// src/app/(shop)/checkout/exito/CheckoutExitoContent.tsx
'use client';

import { useSearchParams } from 'next/navigation';

export function CheckoutExitoContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  if (!sessionId) return null;

  return (
    <p className="text-xs text-[var(--color-text-muted)]">
      Referencia de pago: {sessionId.slice(-12)}
    </p>
  );
}