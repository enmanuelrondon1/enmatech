// src/app/(shop)/checkout/exito/page.tsx
import { Suspense } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { CheckoutExitoContent } from './CheckoutExitoContent';

export default function CheckoutExitoPage() {
  return (
    <main className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <CheckCircle2 className="mb-4 h-16 w-16 text-[var(--color-accent-success)]" />
      <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">¡Pago exitoso!</h1>
      <p className="mb-8 text-[var(--color-text-muted)]">
        Tu pedido fue confirmado. Te enviaremos un correo con los detalles de tu compra.
      </p>

      <Suspense fallback={null}>
        <CheckoutExitoContent />
      </Suspense>

      <div className="mt-8 flex gap-3">
        <Link
          href="/pedidos"
          className="rounded-lg border border-[var(--color-border)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-background-alt)]"
        >
          Ver mis pedidos
        </Link>
        <Link
          href="/productos"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Seguir comprando
        </Link>
      </div>
    </main>
  );
}