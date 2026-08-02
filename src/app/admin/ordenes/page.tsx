// src/app/admin/ordenes/page.tsx
import { prisma } from '@/lib/prisma';
import { OrderStatusSelect } from '@/components/admin/OrderStatusSelect';

export default async function AdminOrdenesPage() {
  const orders = await prisma.order.findMany({
    include: { user: true, items: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Órdenes</h1>

      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
        <table className="w-full text-sm">
          <thead className="border-b border-[var(--color-border)] bg-[var(--color-background-alt)] text-left text-xs uppercase text-[var(--color-text-muted)]">
            <tr>
              <th className="px-4 py-3">Orden</th>
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-[var(--color-border)] last:border-0">
                <td className="px-4 py-3 font-medium text-[var(--color-text)]">
                  #{order.id.slice(-8).toUpperCase()}
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">{order.user.email}</td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">
                  {new Intl.DateTimeFormat('es', { dateStyle: 'short' }).format(order.createdAt)}
                </td>
                <td className="px-4 py-3 font-semibold text-[var(--color-text)]">
                  ${Number(order.total).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[var(--color-text-muted)]">
                  Sin órdenes todavía.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}