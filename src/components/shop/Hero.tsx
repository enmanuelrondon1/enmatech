// src/components/shop/Hero.tsx
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-[var(--color-background-alt)]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
            NUEVA LLEGADA
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-[var(--color-text)] lg:text-5xl">
            Sonido que{" "}
            <span className="text-[var(--color-primary)]">te mueve.</span>
          </h1>
          <p className="mt-4 max-w-md text-[var(--color-text-muted)]">
            Sumérgete en un sonido premium, hecho para cada momento de tu día.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <Link
              href="/productos"
              className="rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-dark)]"
            >
              Comprar ahora
            </Link>
            <button className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)]">
                <Play className="h-4 w-4" />
              </span>
              Ver video
            </button>
          </div>

          <p className="mt-8 text-sm text-[var(--color-text-muted)]">
            <span className="font-semibold text-[var(--color-text)]">50K+</span>{" "}
            clientes felices
          </p>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[var(--color-product-bg)]">
          <Image
            src="/productos/headphones.png"
            alt="Audífonos inalámbricos premium"
            fill
            className="object-contain p-8"
            priority
          />
        </div>
      </div>
    </section>
  );
}
