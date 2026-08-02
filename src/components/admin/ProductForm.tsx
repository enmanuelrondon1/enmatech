// src/components/admin/ProductForm.tsx — cambios clave
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Category } from '@prisma/client';
import { ImageUploader } from './ImageUploader';

type ProductFormData = {
  id?: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  salePrice: string;
  stock: string;
  images: string[]; // ahora es array
  categoryId: string;
};

export function ProductForm({
  categories,
  initialData,
}: {
  categories: Category[];
  initialData?: ProductFormData;
}) {
  const router = useRouter();
  const isEditing = !!initialData?.id;

  const [form, setForm] = useState<ProductFormData>(
    initialData ?? {
      name: '',
      slug: '',
      description: '',
      price: '',
      salePrice: '',
      stock: '',
      images: [],
      categoryId: categories[0]?.id ?? '',
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateSlug = (name: string) =>
    name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      slug: isEditing ? prev.slug : generateSlug(name),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const payload = {
      name: form.name,
      slug: form.slug,
      description: form.description,
      price: Number(form.price),
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      stock: Number(form.stock),
      images: form.images,
      categoryId: form.categoryId,
    };

    const url = isEditing ? `/api/admin/productos/${initialData!.id}` : '/api/admin/productos';
    const method = isEditing ? 'PATCH' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (res.ok) {
      router.push('/admin/productos');
      router.refresh();
    } else {
      const data = await res.json();
      setError(data.error ?? 'Error al guardar el producto');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex max-w-2xl flex-col gap-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Nombre</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => handleNameChange(e.target.value)}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Slug (URL)</label>
        <input
          type="text"
          value={form.slug}
          onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Descripción</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
          rows={3}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Precio regular</label>
          <input
            type="number"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
            className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">
            Precio de oferta (opcional)
          </label>
          <input
            type="number"
            step="0.01"
            value={form.salePrice}
            onChange={(e) => setForm((prev) => ({ ...prev, salePrice: e.target.value }))}
            className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Stock</label>
          <input
            type="number"
            value={form.stock}
            onChange={(e) => setForm((prev) => ({ ...prev, stock: e.target.value }))}
            className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">Categoría</label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm((prev) => ({ ...prev, categoryId: e.target.value }))}
            className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm outline-none focus:border-[var(--color-primary)]"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ImageUploader
        images={form.images}
        onChange={(images) => setForm((prev) => ({ ...prev, images }))}
      />

      {error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-[var(--color-accent-sale)]">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 rounded-lg bg-[var(--color-primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)] disabled:opacity-60"
      >
        {loading ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Crear producto'}
      </button>
    </form>
  );
}