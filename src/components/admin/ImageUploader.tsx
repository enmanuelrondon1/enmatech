// src/components/admin/ImageUploader.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Upload, X, Loader2 } from 'lucide-react';

export function ImageUploader({
  images,
  onChange,
}: {
  images: string[];
  onChange: (images: string[]) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const uploadFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      return res.ok ? data.url : null;
    } catch {
      return null;
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setError('');
    setUploading(true);

    // Sube todas las imágenes seleccionadas en paralelo
    const results = await Promise.all(Array.from(files).map((file) => uploadFile(file)));

    const successfulUploads = results.filter((url): url is string => url !== null);
    const failedCount = results.length - successfulUploads.length;

    if (successfulUploads.length > 0) {
      onChange([...images, ...successfulUploads]);
    }

    if (failedCount > 0) {
      setError(`${failedCount} imagen(es) no se pudieron subir. Intenta de nuevo.`);
    }

    setUploading(false);
    e.target.value = '';
  };

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= images.length) return;
    const updated = [...images];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    onChange(updated);
  };

  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-[var(--color-text)]">
        Imágenes {images.length > 0 && `(${images.length})`}
      </label>
      <p className="mb-2 text-xs text-[var(--color-text-muted)]">
        La primera imagen es la principal (se usa en el catálogo).
      </p>

      <div className="flex flex-wrap gap-3">
        {images.map((img, i) => (
          <div
            key={img}
            className="group relative h-24 w-24 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-product-bg)]"
          >
            <Image src={img} alt={`Imagen ${i + 1}`} fill sizes="96px" className="object-contain p-1" />

            {i === 0 && (
              <span className="absolute left-1 top-1 rounded bg-[var(--color-primary)] px-1.5 py-0.5 text-[10px] font-bold text-white">
                Principal
              </span>
            )}

            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute right-1 top-1 rounded-full bg-white p-1 opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-red-50"
            >
              <X className="h-3 w-3 text-[var(--color-accent-sale)]" />
            </button>

            {images.length > 1 && (
              <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1 bg-black/40 py-0.5 opacity-0 transition group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => moveImage(i, -1)}
                  disabled={i === 0}
                  className="text-xs text-white disabled:opacity-30"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => moveImage(i, 1)}
                  disabled={i === images.length - 1}
                  className="text-xs text-white disabled:opacity-30"
                >
                  →
                </button>
              </div>
            )}
          </div>
        ))}

        <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-[var(--color-border)] text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              <Upload className="h-5 w-5" />
              <span className="text-xs">Subir</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {error && <p className="mt-2 text-xs text-[var(--color-accent-sale)]">{error}</p>}
    </div>
  );
}