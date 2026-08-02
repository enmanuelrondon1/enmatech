// src/app/(shop)/productos/[slug]/page.tsx
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { ProductGallery } from '@/components/shop/ProductGallery';
import { AddToCartPanel } from '@/components/shop/AddToCartPanel';
import { RelatedProducts } from '@/components/shop/RelatedProducts';

export default async function ProductoDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) notFound();

  const price = Number(product.price);
  const salePrice = product.salePrice ? Number(product.salePrice) : undefined;
  const discountPercent = salePrice ? Math.round((1 - salePrice / price) * 100) : undefined;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-[var(--color-text-muted)]">
        <Link href="/" className="hover:text-[var(--color-primary)]">Inicio</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/productos" className="hover:text-[var(--color-primary)]">Productos</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/productos?categoria=${product.category.slug}`} className="hover:text-[var(--color-primary)]">
          {product.category.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-[var(--color-text)]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div>
          <Link
            href={`/productos?categoria=${product.category.slug}`}
            className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]"
          >
            {product.category.name}
          </Link>

          <h1 className="mt-2 text-3xl font-bold text-[var(--color-text)]">{product.name}</h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[var(--color-text)]">
              ${(salePrice ?? price).toFixed(2)}
            </span>
            {salePrice && (
              <>
                <span className="text-lg text-[var(--color-text-muted)] line-through">
                  ${price.toFixed(2)}
                </span>
                <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-bold text-[var(--color-accent-sale)]">
                  -{discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 leading-relaxed text-[var(--color-text-muted)]">
            {product.description}
          </p>

          <div className="mt-4">
            {product.stock > 0 ? (
              <span className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-success)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent-success)]" />
                En stock ({product.stock} disponibles)
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-sale)]">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent-sale)]" />
                Agotado
              </span>
            )}
          </div>

          <div className="my-6 h-px bg-[var(--color-border)]" />

          <AddToCartPanel productId={product.id} stock={product.stock} />

          <div className="mt-8 grid gap-3 rounded-xl border border-[var(--color-border)] p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <Truck className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
              Envío gratis en pedidos +$50
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <RotateCcw className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
              30 días de devolución
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
              Pago 100% seguro
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts categoryId={product.categoryId} excludeProductId={product.id} />
    </main>
  );
}