// src/app/api/checkout/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autenticado' }, { status: 401 });
  }

  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
  });

  if (!cart || cart.items.length === 0) {
    return NextResponse.json({ error: 'Carrito vacío' }, { status: 400 });
  }

  // Validar stock antes de crear la sesión de pago
  for (const item of cart.items) {
    if (item.quantity > item.product.stock) {
      return NextResponse.json(
        { error: `Stock insuficiente para ${item.product.name}` },
        { status: 400 }
      );
    }
  }

  const lineItems = cart.items.map((item) => {
    const unitPrice = Number(item.product.salePrice ?? item.product.price);
    return {
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.product.name,
          images: item.product.images[0]
            ? [`${process.env.NEXT_PUBLIC_APP_URL}${item.product.images[0]}`]
            : undefined,
        },
        unit_amount: Math.round(unitPrice * 100), // Stripe usa centavos
      },
      quantity: item.quantity,
    };
  });

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: lineItems,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/exito?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/carrito`,
    metadata: {
      userId: session.user.id,
      cartId: cart.id,
    },
  });

  return NextResponse.json({ url: checkoutSession.url });
}