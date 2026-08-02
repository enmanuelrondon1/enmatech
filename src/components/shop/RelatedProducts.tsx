// src/components/shop/RelatedProducts.tsx
import { ProductCard } from './ProductCard';
import { prisma } from '@/lib/prisma';

export async function RelatedProducts({
  categoryId,
  excludeProductId,
}: {
  categoryId: string;
  excludeProductId: string;
}) {
  const related = await prisma.product.findMany({
    where: {
      categoryId,
      id: { not: excludeProductId },
    },
    take: 4,
  });

  if (related.length === 0) return null;

  return (
    <section className="mt-16">
      <h2 className="mb-6 text-xl font-bold text-[var(--color-text)]">
        También te puede interesar
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
        {related.map((p) => (
          <ProductCard
            key={p.id}
            product={{
              id: p.id,
              name: p.name,
              slug: p.slug,
              image: p.images[0] ?? '',
              price: Number(p.price),
              salePrice: p.salePrice ? Number(p.salePrice) : undefined,
              discountPercent: p.salePrice
                ? Math.round((1 - Number(p.salePrice) / Number(p.price)) * 100)
                : undefined,
            }}
          />
        ))}
      </div>
    </section>
  );
}