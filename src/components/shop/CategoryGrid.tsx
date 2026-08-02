// src/components/shop/CategoryGrid.tsx
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export async function CategoryGrid() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-[var(--color-text)]">
          Compra por categoría
        </h2>
        <Link
          href="/productos"
          className="text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          Ver todo →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/productos?categoria=${cat.slug}`}
            className="group flex flex-col items-center text-center"
          >
            <div className="relative mb-3 h-24 w-24 overflow-hidden rounded-full transition group-hover:scale-105">
              <Image
                src={cat.image ?? ""}
                alt={cat.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <p className="text-sm font-semibold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
              {cat.name}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {cat._count.products}+ productos
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
