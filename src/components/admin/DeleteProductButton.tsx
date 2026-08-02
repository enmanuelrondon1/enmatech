// src/components/admin/DeleteProductButton.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeleteProductButton({ productId, productName }: { productId: string; productName: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/productos/${productId}`, { method: 'DELETE' });
    setLoading(false);

    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json();
      alert(data.error ?? 'No se pudo eliminar el producto');
    }
    setConfirming(false);
  };

  if (confirming) {
    return (
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[var(--color-text-muted)]">¿Eliminar {productName}?</span>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="font-semibold text-[var(--color-accent-sale)] hover:underline disabled:opacity-50"
        >
          {loading ? 'Eliminando...' : 'Sí'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-[var(--color-text-muted)] hover:underline">
          No
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-xs font-medium text-[var(--color-accent-sale)] hover:underline"
    >
      Eliminar
    </button>
  );
}