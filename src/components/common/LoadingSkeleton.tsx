export function LoadingSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900 animate-pulse">
      <div className="h-52 bg-slate-800" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-20 rounded bg-slate-800" />
        <div className="h-5 w-3/4 rounded bg-slate-800" />
        <div className="h-12 rounded-xl bg-slate-800" />
        <div className="flex justify-between items-center">
          <div className="h-6 w-24 rounded bg-slate-800" />
          <div className="h-9 w-28 rounded-xl bg-slate-800" />
        </div>
      </div>
    </div>
  );
}
