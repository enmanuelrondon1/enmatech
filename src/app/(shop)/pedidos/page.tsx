// src/app/(shop)/pedidos/page.tsx
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import { Package } from 'lucide-react';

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

export default async function PedidosPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: { include: { product: true } } },
    orderBy: { createdAt: 'desc' },
  });

  if (orders.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
        <Package className="mb-4 h-16 w-16 text-[var(--color-border)]" />
        <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">Aún no tienes pedidos</h1>
        <p className="mb-6 text-[var(--color-text-muted)]">Cuando realices una compra, aparecerá aquí.</p>
        <Link
          href="/productos"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Ver productos
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Mis pedidos</h1>

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <Link
            key={order.id}
            href={`/pedidos/${order.id}`}
            className="block rounded-xl border border-[var(--color-border)] p-5 transition hover:border-[var(--color-primary)] hover:shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Pedido #{order.id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(order.createdAt)}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
              >
                {statusLabels[order.status]}
              </span>
            </div>

            <div className="mb-4 flex -space-x-3">
              {order.items.slice(0, 4).map((item) => (
                <div
                  key={item.id}
                  className="relative h-14 w-14 overflow-hidden rounded-lg border-2 border-[var(--color-background)] bg-[var(--color-product-bg)]"
                >
                  <Image
                    src={item.product.images[0] ?? ''}
                    alt={item.product.name}
                    fill
                    sizes="56px"
                    className="object-contain p-1.5"
                  />
                </div>
              ))}
              {order.items.length > 4 && (
                <div className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-[var(--color-background)] bg-[var(--color-background-alt)] text-xs font-semibold text-[var(--color-text-muted)]">
                  +{order.items.length - 4}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--color-text-muted)]">
                {order.items.length} {order.items.length === 1 ? 'producto' : 'productos'}
              </span>
              <span className="font-bold text-[var(--color-text)]">${Number(order.total).toFixed(2)}</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}