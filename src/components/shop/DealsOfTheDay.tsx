// src/components/shop/DealsOfTheDay.tsx
import Link from 'next/link';
import { ProductCard } from './ProductCard';
import { CountdownTimer } from './CountdownTimer';
import { prisma } from '@/lib/prisma';

export async function DealsOfTheDay() {
  const products = await prisma.product.findMany({
    where: { salePrice: { not: null } },
    take: 5,
  });

  const target = new Date();
  target.setHours(target.getHours() + 12);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-[var(--color-text)]">Ofertas del día</h2>
          <CountdownTimer targetDate={target} />
        </div>
        <Link href="/productos?oferta=true" className="text-sm font-medium text-[var(--color-primary)] hover:underline">
          Ver todo →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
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
    </section>
  );
}