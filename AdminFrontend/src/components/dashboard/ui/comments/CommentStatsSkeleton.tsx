import { Skeleton } from '../../../ui/Skeleton';

export default function CommentStatsSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-card rounded-xl border border-border p-4 flex flex-col items-center"
        >
          <Skeleton className="h-7 w-10 mb-2" />
          <Skeleton className="h-3 w-14" />
        </div>
      ))}
    </div>
  );
}
