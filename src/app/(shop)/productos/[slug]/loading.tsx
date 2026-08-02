// src/app/(shop)/productos/[slug]/loading.tsx
export default function ProductoDetalleLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div className="mb-6 h-4 w-64 animate-pulse rounded bg-[var(--color-border)]" />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="aspect-square w-full animate-pulse rounded-2xl bg-[var(--color-border)]" />

        <div>
          <div className="mb-3 h-4 w-24 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="mb-4 h-9 w-3/4 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="mb-4 h-8 w-32 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="mb-2 h-4 w-full animate-pulse rounded bg-[var(--color-border)]" />
          <div className="mb-6 h-4 w-2/3 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="h-12 w-full animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>
      </div>
    </main>
  );
}