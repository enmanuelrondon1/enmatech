// src/app/admin/productos/nuevo/page.tsx
import { prisma } from '@/lib/prisma';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function NuevoProductoPage() {
  const categories = await prisma.category.findMany();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Nuevo producto</h1>
      <ProductForm categories={categories} />
    </div>
  );
}