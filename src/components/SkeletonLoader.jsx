export default function SkeletonLoader({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-slate-200 ${className}`}
      aria-hidden="true"
    />
  );
}

export function CarCardSkeleton() {
  return (
    <div className="card overflow-hidden">
      <SkeletonLoader className="h-56 w-full" />
      <div className="p-5">
        <SkeletonLoader className="mb-3 h-6 w-3/4" />
        <SkeletonLoader className="mb-4 h-4 w-1/2" />
        <div className="flex gap-4">
          <SkeletonLoader className="h-4 w-20" />
          <SkeletonLoader className="h-4 w-16" />
          <SkeletonLoader className="h-4 w-16" />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <SkeletonLoader className="h-8 w-32" />
          <SkeletonLoader className="h-10 w-24 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
