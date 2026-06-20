import { Skeleton } from '../../../ui/Skeleton';

interface PostsTableSkeletonProps {
  rows?: number;
}

export default function PostsTableSkeleton({
  rows = 8,
}: PostsTableSkeletonProps) {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Title
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                Status
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                Date
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                Views
              </th>
              <th className="px-5 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {Array.from({ length: rows }).map((_, i) => (
              <tr key={i}>
                {/* Title + mobile status + tags */}
                <td className="px-5 py-4">
                  <Skeleton className="h-4 w-44 mb-2" />
                  <Skeleton className="h-5 w-16 rounded-full mb-1.5 md:hidden" />
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    <Skeleton className="h-4 w-12 rounded" />
                    <Skeleton className="h-4 w-14 rounded" />
                  </div>
                </td>

                {/* Status */}
                <td className="px-5 py-4 hidden md:table-cell">
                  <Skeleton className="h-5 w-20 rounded-full" />
                </td>

                {/* Date */}
                <td className="px-5 py-4 hidden lg:table-cell">
                  <Skeleton className="h-4 w-24" />
                </td>

                {/* Views */}
                <td className="px-5 py-4 hidden lg:table-cell">
                  <Skeleton className="h-4 w-12" />
                </td>

                {/* Actions */}
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Skeleton className="w-8 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                    <Skeleton className="w-8 h-8 rounded-lg" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table footer */}
      <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-4">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-8 w-32 rounded-lg" />
      </div>
    </div>
  );
}
