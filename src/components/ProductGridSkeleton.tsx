export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          <div className="h-56 w-full bg-slate-100" />
          <div className="space-y-4 p-5">
            <div className="flex justify-between">
              <div className="h-4 w-16 rounded-full bg-slate-100" />
              <div className="h-4 w-12 rounded-full bg-slate-100" />
            </div>
            <div className="space-y-2">
              <div className="h-6 w-3/4 rounded-lg bg-slate-100" />
              <div className="h-6 w-1/2 rounded-lg bg-slate-100" />
            </div>
            <div className="space-y-1">
              <div className="h-3 w-full rounded bg-slate-50" />
              <div className="h-3 w-5/6 rounded bg-slate-50" />
            </div>
            <div className="flex gap-2 pt-2">
              <div className="h-5 w-16 rounded-lg bg-slate-50" />
              <div className="h-5 w-16 rounded-lg bg-slate-50" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
