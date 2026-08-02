// src/app/admin/page.tsx
import { prisma } from '@/lib/prisma';
import { DollarSign, ShoppingBag, Package, AlertTriangle } from 'lucide-react';

export default async function AdminDashboardPage() {
  const [orders, productCount, lowStockProducts, recentOrders] = await Promise.all([
    prisma.order.findMany({ where: { status: { not: 'CANCELADO' } } }),
    prisma.product.count(),
    prisma.product.findMany({ where: { stock: { lt: 10 } }, orderBy: { stock: 'asc' }, take: 5 }),
    prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: { user: true },
    }),
  ]);

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);

  const stats = [
    { label: 'Ingresos totales', value: `$${totalRevenue.toFixed(2)}`, icon: DollarSign },
    { label: 'Órdenes', value: orders.length, icon: ShoppingBag },
    { label: 'Productos', value: productCount, icon: Package },
    { label: 'Bajo stock', value: lowStockProducts.length, icon: AlertTriangle },
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Dashboard</h1>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[var(--color-border)] p-5">
            <stat.icon className="mb-3 h-5 w-5 text-[var(--color-primary)]" />
            <p className="text-2xl font-bold text-[var(--color-text)]">{stat.value}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] p-5">
          <h2 className="mb-4 text-sm font-semibold text-[var(--color-text)]">Órdenes recientes</h2>
          <div className="flex flex-col gap-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-[var(--color-text)]">
                    #{order.id.slice(-8).toUpperCase()}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">{order.user.email}</p>
                </div>
                <span className="font-semibold text-[var(--color-text)]">
                  ${Number(order.total).toFixed(2)}
                </span>
              </div>
            ))}
            {recentOrders.length === 0 && (
              <p className="text-sm text-[var(--color-text-muted)]">Sin órdenes todavía.</p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] p-5">
          <h2 className="mb-4 text-sm font-semibold text-[var(--color-text)]">Productos con bajo stock</h2>
          <div className="flex flex-col gap-3">
            {lowStockProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between text-sm">
                <p className="font-medium text-[var(--color-text)]">{product.name}</p>
                <span
                  className={`font-semibold ${
                    product.stock === 0 ? 'text-[var(--color-accent-sale)]' : 'text-[var(--color-text)]'
                  }`}
                >
                  {product.stock} unidades
                </span>
              </div>
            ))}
            {lowStockProducts.length === 0 && (
              <p className="text-sm text-[var(--color-text-muted)]">Todo el inventario está bien.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}