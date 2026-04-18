export function SkeletonLoader({ width = 'w-full', height = 'h-4', className = '' }: { width?: string; height?: string; className?: string }) {
  return (
    <div className={`${width} ${height} bg-white/10 rounded-lg animate-pulse ${className}`} />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-4">
      <SkeletonLoader width="w-1/3" height="h-6" />
      <div className="space-y-3">
        <SkeletonLoader height="h-4" />
        <SkeletonLoader height="h-4" width="w-5/6" />
        <SkeletonLoader height="h-4" width="w-4/6" />
      </div>
    </div>
  );
}

export function SkeletonTransactionItem() {
  return (
    <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 animate-pulse">
      <div className="flex items-center gap-4 flex-1">
        <SkeletonLoader width="w-10" height="h-10" className="rounded-lg" />
        <div className="flex-1 space-y-2">
          <SkeletonLoader width="w-1/3" height="h-4" />
          <SkeletonLoader width="w-1/4" height="h-3" />
        </div>
      </div>
      <SkeletonLoader width="w-1/6" height="h-4" />
    </div>
  );
}
