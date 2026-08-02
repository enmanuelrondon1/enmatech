// src/app/admin/productos/page.tsx
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import Image from 'next/image';
import { Plus } from 'lucide-react';
import { DeleteProductButton } from '@/components/admin/DeleteProductButton';

export default async function AdminProductosPage() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Productos</h1>
        <Link
          href="/admin/productos/nuevo"
          className="flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)]"
        >
          <Plus className="h-4 w-4" />
          Nuevo producto
        </Link>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
        <table className="w-full text-sm">
          <thead className="border-b border-[var(--color-border)] bg-[var(--color-background-alt)] text-left text-xs uppercase text-[var(--color-text-muted)]">
            <tr>
              <th className="px-4 py-3">Producto</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-[var(--color-border)] last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md bg-[var(--color-product-bg)]">
                      <Image
                        src={product.images[0] ?? ''}
                        alt={product.name}
                        fill
                        sizes="40px"
                        className="object-contain p-1"
                      />
                    </div>
                    <span className="font-medium text-[var(--color-text)]">{product.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">{product.category.name}</td>
                <td className="px-4 py-3 text-[var(--color-text)]">
                  ${Number(product.salePrice ?? product.price).toFixed(2)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={
                      product.stock === 0
                        ? 'font-semibold text-[var(--color-accent-sale)]'
                        : product.stock < 10
                        ? 'font-semibold text-yellow-600'
                        : 'text-[var(--color-text)]'
                    }
                  >
                    {product.stock}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/admin/productos/${product.id}`}
                      className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                    >
                      Editar
                    </Link>
                    <DeleteProductButton productId={product.id} productName={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}