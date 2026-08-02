// src/app/(shop)/pedidos/loading.tsx
export default function PedidosLoading() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <div className="mb-6 h-8 w-40 animate-pulse rounded bg-[var(--color-border)]" />
      <div className="flex flex-col gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-xl border border-[var(--color-border)] p-5">
            <div className="mb-4 flex justify-between">
              <div className="h-4 w-32 animate-pulse rounded bg-[var(--color-border)]" />
              <div className="h-6 w-20 animate-pulse rounded-full bg-[var(--color-border)]" />
            </div>
            <div className="flex gap-2">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="h-14 w-14 animate-pulse rounded-lg bg-[var(--color-border)]" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}