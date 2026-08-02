// src/components/shop/ProductGallery.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const gallery = images.length > 0 ? images : ['/productos/placeholder.png'];

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[var(--color-product-bg)]">
        <Image
          src={gallery[active]}
          alt={name}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-10"
          priority
        />
      </div>

      {gallery.length > 1 && (
        <div className="mt-4 flex gap-3">
          {gallery.map((img, i) => (
            <button
              key={img}
              onClick={() => setActive(i)}
              className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 bg-[var(--color-product-bg)] transition ${
                active === i ? 'border-[var(--color-primary)]' : 'border-transparent'
              }`}
            >
              <Image src={img} alt={`${name} vista ${i + 1}`} fill sizes="80px" className="object-contain p-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}