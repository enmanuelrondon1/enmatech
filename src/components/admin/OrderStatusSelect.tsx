// src/components/admin/OrderStatusSelect.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const statuses = ['PENDIENTE', 'PAGADO', 'ENVIADO', 'ENTREGADO', 'CANCELADO'];

const statusStyles: Record<string, string> = {
  PENDIENTE: 'bg-yellow-50 text-yellow-700',
  PAGADO: 'bg-blue-50 text-blue-700',
  ENVIADO: 'bg-purple-50 text-purple-700',
  ENTREGADO: 'bg-green-50 text-[var(--color-accent-success)]',
  CANCELADO: 'bg-red-50 text-[var(--color-accent-sale)]',
};

export function OrderStatusSelect({ orderId, currentStatus }: { orderId: string; currentStatus: string }) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (newStatus: string) => {
    const previous = status;
    setStatus(newStatus);
    setLoading(true);

    const res = await fetch(`/api/admin/ordenes/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });

    setLoading(false);

    if (res.ok) {
      router.refresh();
    } else {
      setStatus(previous);
      alert('No se pudo actualizar el estado');
    }
  };

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value)}
      disabled={loading}
      className={`rounded-full border-0 px-3 py-1 text-xs font-semibold outline-none disabled:opacity-60 ${statusStyles[status]}`}
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s.charAt(0) + s.slice(1).toLowerCase()}
        </option>
      ))}
    </select>
  );
}