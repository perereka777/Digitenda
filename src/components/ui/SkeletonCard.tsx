export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card"
    >
      <div className="aspect-square w-full animate-pulse bg-surface" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-20 animate-pulse rounded bg-surface" />
        <div className="h-4 w-full animate-pulse rounded bg-surface" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface" />
        <div className="h-6 w-28 animate-pulse rounded bg-surface" />
        <div className="h-9 w-full animate-pulse rounded-xl bg-surface" />
      </div>
    </div>
  );
}
