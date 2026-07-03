import { Skeleton } from './Skeleton';

export default function FeaturedPostSkeleton() {
  return (
    <section className="mx-auto mb-12 max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm md:flex-row">
        <Skeleton className="min-h-48 rounded-none md:w-2/5" />
        <div className="flex flex-1 flex-col justify-center gap-4 p-8">
          <div className="flex items-center gap-3">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-7 w-4/5" />
            <Skeleton className="h-7 w-3/5" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Skeleton className="size-8 rounded-full" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-14" />
          </div>
        </div>
      </div>
    </section>
  );
}
