import { Skeleton } from '../../../ui/Skeleton';

interface CommentsListSkeletonProps {
  rows?: number;
}

export default function CommentsListSkeleton({
  rows = 7,
}: CommentsListSkeletonProps) {
  return (
    <div className="bg-card rounded-xl border border-border divide-y divide-border overflow-hidden">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-5 flex items-start gap-4">
          {/* Avatar */}
          <Skeleton className="w-10 h-10 rounded-full shrink-0" />

          <div className="flex-1 min-w-0">
            {/* Name + badges + timestamp */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-3 w-12 ml-auto" />
            </div>

            {/* "On: post title" line */}
            <Skeleton className="h-3 w-40 mb-2.5" />

            {/* Comment body */}
            <div className="space-y-1.5">
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-1 shrink-0">
            <Skeleton className="w-8 h-8 rounded-lg" />
            <Skeleton className="w-8 h-8 rounded-lg" />
          </div>
        </div>
      ))}

      {/* Pagination footer */}
      <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-4">
        <Skeleton className="h-3 w-44" />
        <Skeleton className="h-8 w-32 rounded-lg" />
      </div>
    </div>
  );
}
