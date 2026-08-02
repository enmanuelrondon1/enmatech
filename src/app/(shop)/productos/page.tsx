// src/app/(shop)/productos/page.tsx
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/shop/ProductCard';
import { ProductFilters } from '@/components/shop/ProductFilters';
import type { Prisma } from '@prisma/client';

type SearchParams = {
  categoria?: string;
  precioMin?: string;
  precioMax?: string;
  oferta?: string;
  buscar?: string;
  orden?: string;
};

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const where: Prisma.ProductWhereInput = {};

  if (params.categoria) {
    where.category = { slug: params.categoria };
  }

  if (params.oferta === 'true') {
    where.salePrice = { not: null };
  }

  if (params.buscar) {
    where.name = { contains: params.buscar, mode: 'insensitive' };
  }

  if (params.precioMin || params.precioMax) {
    where.price = {};
    if (params.precioMin) where.price.gte = Number(params.precioMin);
    if (params.precioMax) where.price.lte = Number(params.precioMax);
  }

  let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: 'desc' };
  if (params.orden === 'precio-asc') orderBy = { price: 'asc' };
  if (params.orden === 'precio-desc') orderBy = { price: 'desc' };

  const [products, categories] = await Promise.all([
    prisma.product.findMany({ where, orderBy, include: { category: true } }),
    prisma.category.findMany(),
  ]);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">
        {params.categoria
          ? categories.find((c) => c.slug === params.categoria)?.name ?? 'Productos'
          : 'Todos los productos'}
      </h1>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <ProductFilters categories={categories} />

        <div>
          <p className="mb-4 text-sm text-[var(--color-text-muted)]">
            {products.length} {products.length === 1 ? 'producto encontrado' : 'productos encontrados'}
          </p>

          {products.length === 0 ? (
            <p className="py-16 text-center text-[var(--color-text-muted)]">
              No encontramos productos con esos filtros.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    id: product.id,
                    name: product.name,
                    slug: product.slug,
                    image: product.images[0] ?? '',
                    price: Number(product.price),
                    salePrice: product.salePrice ? Number(product.salePrice) : undefined,
                    discountPercent: product.salePrice
                      ? Math.round((1 - Number(product.salePrice) / Number(product.price)) * 100)
                      : undefined,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}