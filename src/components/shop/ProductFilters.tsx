// src/components/shop/ProductFilters.tsx
'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import type { Category } from '@prisma/client';

export function ProductFilters({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategoria = searchParams.get('categoria');
  const currentOrden = searchParams.get('orden') ?? '';
  const [precioMin, setPrecioMin] = useState(searchParams.get('precioMin') ?? '');
  const [precioMax, setPrecioMax] = useState(searchParams.get('precioMax') ?? '');

  const hasActiveFilters =
    searchParams.get('categoria') ||
    searchParams.get('precioMin') ||
    searchParams.get('precioMax') ||
    searchParams.get('buscar') ||
    searchParams.get('orden');

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const applyPrecio = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (precioMin) params.set('precioMin', precioMin); else params.delete('precioMin');
    if (precioMax) params.set('precioMax', precioMax); else params.delete('precioMax');
    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    setPrecioMin('');
    setPrecioMax('');
    router.push(pathname);
  };

  return (
    <aside className="flex flex-col gap-6">
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="flex w-fit items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)] hover:border-[var(--color-accent-sale)] hover:text-[var(--color-accent-sale)]"
        >
          <X className="h-3.5 w-3.5" />
          Limpiar filtros
        </button>
      )}

      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--color-text)]">Categoría</h3>
        <div className="flex flex-col gap-2">
          <button
            onClick={() => updateParam('categoria', null)}
            className={`text-left text-sm ${!currentCategoria ? 'font-semibold text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}
          >
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => updateParam('categoria', cat.slug)}
              className={`text-left text-sm ${currentCategoria === cat.slug ? 'font-semibold text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--color-text)]">Precio</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={precioMin}
            onChange={(e) => setPrecioMin(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border)] px-2 py-1.5 text-sm"
          />
          <span className="text-[var(--color-text-muted)]">–</span>
          <input
            type="number"
            placeholder="Max"
            value={precioMax}
            onChange={(e) => setPrecioMax(e.target.value)}
            className="w-full rounded-md border border-[var(--color-border)] px-2 py-1.5 text-sm"
          />
        </div>
        <button
          onClick={applyPrecio}
          className="mt-2 w-full rounded-md bg-[var(--color-primary)] py-1.5 text-sm font-medium text-white hover:bg-[var(--color-primary-dark)]"
        >
          Aplicar
        </button>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-[var(--color-text)]">Ordenar por</h3>
        <select
          value={currentOrden}
          onChange={(e) => updateParam('orden', e.target.value || null)}
          className="w-full rounded-md border border-[var(--color-border)] px-2 py-1.5 text-sm"
        >
          <option value="">Más recientes</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
        </select>
      </div>
    </aside>
  );
}