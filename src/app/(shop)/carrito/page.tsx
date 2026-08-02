// src/app/(shop)/carrito/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function CarritoPage() {
  const { items, loading, updateQuantity, removeItem } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);

  
const handleCheckout = async () => {
  setCheckingOut(true);
  try {
    const res = await fetch('/api/checkout', { method: 'POST' });
    const data = await res.json();

    if (res.ok && data.url) {
      window.location.href = data.url;
    } else {
      alert(data.error ?? 'Error al procesar el pago. Intenta de nuevo.');
      setCheckingOut(false);
    }
  } catch {
    alert('No se pudo conectar con el servidor. Intenta de nuevo.');
    setCheckingOut(false);
  }
};
  const subtotal = items.reduce((sum, item) => {
    const price = Number(item.product.salePrice ?? item.product.price);
    return sum + price * item.quantity;
  }, 0);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-[var(--color-text-muted)]">
        Cargando carrito...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center">
        <ShoppingBag className="mb-4 h-16 w-16 text-[var(--color-border)]" />
        <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">
          Tu carrito está vacío
        </h1>
        <p className="mb-6 text-[var(--color-text-muted)]">
          Explora nuestros productos y encuentra algo que te encante.
        </p>
        <Link
          href="/productos"
          className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">
        Tu carrito
      </h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4">
          {items.map((item) => {
            const price = Number(item.product.salePrice ?? item.product.price);
            return (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl border border-[var(--color-border)] p-4"
              >
                <Link
                  href={`/productos/${item.product.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--color-product-bg)]"
                >
                  <Image
                    src={item.product.images[0] ?? ""}
                    alt={item.product.name}
                    fill
                    sizes="96px"
                    className="object-contain p-2"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <Link
                      href={`/productos/${item.product.slug}`}
                      className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)]"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      aria-label="Eliminar del carrito"
                      className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-sale)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-md border border-[var(--color-border)]">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)]"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            Math.min(item.product.stock, item.quantity + 1),
                          )
                        }
                        className="flex h-8 w-8 items-center justify-center text-[var(--color-text)] hover:text-[var(--color-primary)]"
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-sm font-bold text-[var(--color-text)]">
                      ${(price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-fit rounded-xl border border-[var(--color-border)] p-5">
          <h2 className="mb-4 text-lg font-bold text-[var(--color-text)]">
            Resumen
          </h2>
          <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-[var(--color-text-muted)]">
            <span>Envío</span>
            <span>{subtotal >= 50 ? "Gratis" : "$9.99"}</span>
          </div>
          <div className="my-4 h-px bg-[var(--color-border)]" />
          <div className="flex justify-between text-base font-bold text-[var(--color-text)]">
            <span>Total</span>
            <span>${(subtotal + (subtotal >= 50 ? 0 : 9.99)).toFixed(2)}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={checkingOut}
            className="mt-6 w-full rounded-lg bg-[var(--color-primary)] py-3 text-center text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
          >
            {checkingOut ? "Redirigiendo..." : "Proceder al pago"}
          </button>
        </div>
      </div>
    </main>
  );
}
