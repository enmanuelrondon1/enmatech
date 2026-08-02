// src/components/shop/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import type { ProductCardData } from "@/types/product";

export function ProductCard({ product }: { product: ProductCardData }) {
  const hasDiscount = !!product.salePrice;

  return (
    <div className="group relative rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] p-4 transition hover:shadow-md">
      {hasDiscount && (
        <span className="absolute left-3 top-3 z-10 rounded-md bg-[var(--color-accent-sale)] px-2 py-1 text-xs font-bold text-white">
          -{product.discountPercent}%
        </span>
      )}

      <button
        aria-label="Agregar a favoritos"
        className="absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 opacity-0 shadow-sm transition group-hover:opacity-100"
      >
        <Heart className="h-4 w-4 text-[var(--color-text)]" />
      </button>

      <Link href={`/productos/${product.slug}`}>
        <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-[var(--color-product-bg)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-contain p-6 transition group-hover:scale-105"
          />
        </div>

        <h3 className="mb-2 line-clamp-2 text-sm font-medium text-[var(--color-text)]">
          {product.name}
        </h3>
      </Link>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-[var(--color-text)]">
            ${(product.salePrice ?? product.price).toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-[var(--color-text-muted)] line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
        <button
          aria-label="Agregar al carrito"
          className="rounded-md bg-[var(--color-primary)] p-2 text-white transition hover:bg-[var(--color-primary-dark)]"
        >
          <ShoppingCart className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
