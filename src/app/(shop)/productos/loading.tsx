// src/app/(shop)/productos/loading.tsx
export default function ProductosLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6 h-8 w-56 animate-pulse rounded-md bg-[var(--color-border)]" />

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Filtros skeleton */}
        <aside className="hidden flex-col gap-6 lg:flex">
          <div className="h-5 w-20 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="flex flex-col gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 w-24 animate-pulse rounded bg-[var(--color-border)]" />
            ))}
          </div>
        </aside>

        {/* Grid de productos skeleton */}
        <div>
          <div className="mb-4 h-4 w-40 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-xl border border-[var(--color-border)] p-4">
                <div className="mb-3 aspect-square w-full animate-pulse rounded-lg bg-[var(--color-border)]" />
                <div className="mb-2 h-4 w-full animate-pulse rounded bg-[var(--color-border)]" />
                <div className="flex items-center justify-between">
                  <div className="h-5 w-16 animate-pulse rounded bg-[var(--color-border)]" />
                  <div className="h-8 w-8 animate-pulse rounded-md bg-[var(--color-border)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}