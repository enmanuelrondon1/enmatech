// src/app/admin/layout.tsx
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Package, ShoppingBag, ArrowLeft } from 'lucide-react';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/productos', label: 'Productos', icon: Package },
  { href: '/admin/ordenes', label: 'Órdenes', icon: ShoppingBag },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') redirect('/login');

  return (
    <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-7xl">
      <aside className="hidden w-56 shrink-0 border-r border-[var(--color-border)] py-8 pr-6 md:block">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
          Panel admin
        </p>
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-background-alt)]"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="my-4 h-px bg-[var(--color-border)]" />
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[var(--color-text-muted)] transition hover:bg-[var(--color-background-alt)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a la tienda
        </Link>
      </aside>

      <div className="flex-1 px-4 py-8 lg:px-8">{children}</div>
    </div>
  );
}