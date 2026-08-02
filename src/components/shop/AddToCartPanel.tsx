// src/components/shop/AddToCartPanel.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Minus, Plus, ShoppingCart, Heart, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function AddToCartPanel({ productId, stock }: { productId: string; stock: number }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const increase = () => setQuantity((q) => Math.min(stock, q + 1));

  const handleAddToCart = async () => {
    setStatus('loading');
    const result = await addItem(productId, quantity);

    if (result.needsLogin) {
      router.push('/login');
      return;
    }

    if (result.ok) {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 2000);
    } else {
      setStatus('idle');
    }
  };

  if (stock === 0) {
    return (
      <button
        disabled
        className="w-full cursor-not-allowed rounded-lg bg-[var(--color-border)] py-3 text-sm font-semibold text-[var(--color-text-muted)]"
      >
        Producto agotado
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center rounded-lg border border-[var(--color-border)]">
        <button
          onClick={decrease}
          aria-label="Disminuir cantidad"
          className="flex h-11 w-11 items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] disabled:opacity-30"
          disabled={quantity <= 1}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center text-sm font-semibold text-[var(--color-text)]">
          {quantity}
        </span>
        <button
          onClick={increase}
          aria-label="Aumentar cantidad"
          className="flex h-11 w-11 items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)] disabled:opacity-30"
          disabled={quantity >= stock}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button
        onClick={handleAddToCart}
        disabled={status === 'loading'}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
      >
        {status === 'success' ? (
          <>
            <Check className="h-4 w-4" />
            Agregado
          </>
        ) : (
          <>
            <ShoppingCart className="h-4 w-4" />
            {status === 'loading' ? 'Agregando...' : 'Agregar al carrito'}
          </>
        )}
      </button>

      <button
        aria-label="Agregar a favoritos"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text)] transition hover:border-[var(--color-accent-sale)] hover:text-[var(--color-accent-sale)]"
      >
        <Heart className="h-4 w-4" />
      </button>
    </div>
  );
}