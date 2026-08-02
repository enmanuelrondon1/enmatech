// src/app/(shop)/favoritos/page.tsx
'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useFavorites } from '@/context/FavoritesContext';
import { ProductCard } from '@/components/shop/ProductCard';

export default function FavoritosPage() {
  const { favorites, loading } = useFavorites();

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center text-[var(--color-text-muted)]">
        Cargando favoritos...
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
        <Heart className="mb-4 h-16 w-16 text-[var(--color-border)]" />
        <h1 className="mb-2 text-2xl font-bold text-[var(--color-text)]">Aún no tienes favoritos</h1>
        <p className="mb-6 text-[var(--color-text-muted)]">
          Guarda los productos que más te gusten para encontrarlos fácil después.
        </p>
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
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Mis favoritos</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {favorites.map((fav) => (
          <ProductCard
            key={fav.id}
            product={{
              id: fav.product.id,
              name: fav.product.name,
              slug: fav.product.slug,
              image: fav.product.images[0] ?? '',
              price: Number(fav.product.price),
              salePrice: fav.product.salePrice ? Number(fav.product.salePrice) : undefined,
              discountPercent: fav.product.salePrice
                ? Math.round((1 - Number(fav.product.salePrice) / Number(fav.product.price)) * 100)
                : undefined,
            }}
          />
        ))}
      </div>
    </main>
  );
}"feat: add favorites functionality"