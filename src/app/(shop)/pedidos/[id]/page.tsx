// src/app/(shop)/pedidos/[id]/page.tsx
import { auth } from '@/lib/auth';
import { redirect, notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft } from 'lucide-react';

const statusStyles: Record<string, string> = {
  PENDIENTE: 'bg-yellow-50 text-yellow-700',
  PAGADO: 'bg-blue-50 text-blue-700',
  ENVIADO: 'bg-purple-50 text-purple-700',
  ENTREGADO: 'bg-green-50 text-[var(--color-accent-success)]',
  CANCELADO: 'bg-red-50 text-[var(--color-accent-sale)]',
};

const statusLabels: Record<string, string> = {
  PENDIENTE: 'Pendiente',
  PAGADO: 'Pagado',
  ENVIADO: 'Enviado',
  ENTREGADO: 'Entregado',
  CANCELADO: 'Cancelado',
};

export default async function PedidoDetallePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      items: { include: { product: true } },
      address: true,
    },
  });

  if (!order || order.userId !== session.user.id) notFound();

  const subtotal = order.items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
      <Link
        href="/pedidos"
        className="mb-6 flex items-center gap-1 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
      >
        <ChevronLeft className="h-4 w-4" />
        Volver a mis pedidos
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">
            Pedido #{order.id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            {new Intl.DateTimeFormat('es', { dateStyle: 'long', timeStyle: 'short' }).format(order.createdAt)}
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}>
          {statusLabels[order.status]}
        </span>
      </div>

      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[var(--color-border)] p-5">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[var(--color-product-bg)]">
              <Image
                src={item.product.images[0] ?? ''}
                alt={item.product.name}
                fill
                sizes="64px"
                className="object-contain p-2"
              />
            </div>
            <div className="flex-1">
              <Link
                href={`/productos/${item.product.slug}`}
                className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
              >
                {item.product.name}
              </Link>
              <p className="text-xs text-[var(--color-text-muted)]">
                {item.quantity} x ${Number(item.price).toFixed(2)}
              </p>
            </div>
            <span className="text-sm font-bold text-[var(--color-text)]">
              ${(Number(item.price) * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-border)] p-5">
        <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="my-3 h-px bg-[var(--color-border)]" />
        <div className="flex justify-between text-base font-bold text-[var(--color-text)]">
          <span>Total</span>
          <span>${Number(order.total).toFixed(2)}</span>
        </div>
      </div>
    </main>
  );
}