// src/app/loading.tsx
export default function HomeLoading() {
  return (
    <main>
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <div className="mb-4 h-6 w-32 animate-pulse rounded-full bg-[var(--color-border)]" />
          <div className="mb-2 h-12 w-full animate-pulse rounded bg-[var(--color-border)]" />
          <div className="mb-6 h-12 w-2/3 animate-pulse rounded bg-[var(--color-border)]" />
          <div className="h-12 w-40 animate-pulse rounded-lg bg-[var(--color-border)]" />
        </div>
        <div className="aspect-square w-full animate-pulse rounded-2xl bg-[var(--color-border)]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-6 h-7 w-48 animate-pulse rounded bg-[var(--color-border)]" />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="mb-3 h-24 w-24 animate-pulse rounded-full bg-[var(--color-border)]" />
              <div className="h-4 w-16 animate-pulse rounded bg-[var(--color-border)]" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}