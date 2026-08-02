// src/components/shop/PromoBanners.tsx
import Image from 'next/image';
import Link from 'next/link';

const banners = [
  {
    title: 'Wireless Headphones',
    subtitle: 'Sonido profundo y graves cristalinos',
    cta: 'Comprar ahora',
    href: '/productos?categoria=audifonos',
    bg: 'bg-emerald-50',
    accent: 'text-emerald-700',
    image: '/banners/headphones-promo.png',
  },
  {
    title: 'Smart Watch',
    subtitle: 'Monitorea tu salud, día tras día',
    cta: 'Comprar ahora',
    href: '/productos?categoria=smartwatches',
    bg: 'bg-violet-50',
    accent: 'text-violet-700',
    image: '/banners/smartwatch-promo.png',
  },
];

export function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="grid gap-6 sm:grid-cols-2">
        {banners.map((banner) => (
          <Link
            key={banner.title}
            href={banner.href}
            className={`group relative flex items-center overflow-hidden rounded-2xl ${banner.bg} p-8`}
          >
            <div className="relative z-10 max-w-[55%]">
              <p className={`text-xs font-bold uppercase tracking-wide ${banner.accent}`}>
                {banner.subtitle}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[var(--color-text)]">
                {banner.title}
              </h3>
              <span
                className={`mt-4 inline-block rounded-lg bg-[var(--color-text)] px-4 py-2 text-xs font-semibold text-white transition group-hover:opacity-90`}
              >
                {banner.cta}
              </span>
            </div>

            <div className="absolute right-0 top-0 h-full w-1/2">
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-contain p-6 transition group-hover:scale-105"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}