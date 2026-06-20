import { Skeleton } from '../../../ui/Skeleton';

export function PostEditorSkeleton() {
  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Top bar: back link + action buttons */}
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-4 w-28" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-28 rounded-lg" />
          <Skeleton className="h-8 w-24 rounded-lg" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Title input */}
          <div className="bg-card rounded-xl border border-border p-6">
            <Skeleton className="h-9 w-3/4 mb-4" />
            <div className="pt-3 border-t border-border">
              <Skeleton className="h-3 w-24" />
            </div>
          </div>

          {/* Editor with toolbar */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-secondary/30">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="w-8 h-8 rounded" />
              ))}
              <div className="w-px h-5 bg-border mx-1" />
              <Skeleton className="h-8 w-8 rounded" />
              <Skeleton className="h-8 w-8 rounded" />
              <Skeleton className="h-8 w-8 rounded" />
            </div>

            {/* Editor body */}
            <div className="w-full px-6 py-5 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-border bg-secondary/30">
              <Skeleton className="h-3 w-32" />
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Publish settings */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-3">
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-9 w-full rounded-lg" />
          </div>

          {/* Tags */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-3">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-9 w-full rounded-lg" />
            <div className="flex flex-wrap gap-1.5">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>

          {/* SEO preview */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-3">
            <Skeleton className="h-4 w-24" />
            <div className="rounded-lg bg-secondary/50 p-3 space-y-2">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
