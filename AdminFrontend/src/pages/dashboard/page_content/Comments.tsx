import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/auth/AuthContext';
import { getCommentStats } from '../../../api/posts/comments.api';
import { cn } from '../../../utils/cn';
import { appAlert } from '../../../lib/toast/appAlert';
import { Search } from 'lucide-react';
import CommentsList from '../../../components/dashboard/ui/comments/CommentsList';

const FILTER = ['all', 'APPROVED', 'PENDING', 'guest', 'registered'] as const;
export type CommentsFilter = (typeof FILTER)[number];

function Comments() {
  const { token, logout } = useAuth();
  const [filter, setFilter] = useState<CommentsFilter>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const {
    data: commentStats,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['commentStats'],
    queryFn: () => getCommentStats({ token, logout }),
  });

  useEffect(() => {
    if (isError) {
      appAlert.error('Failed to load comment stats');
    }
  }, [isError]);

  const COMMENTSATS = [
    {
      label: 'Total',
      value: commentStats?.total,
      color: 'text-foreground',
    },
    {
      label: 'Approved',
      value: commentStats?.approved,
      color: 'text-green-600 dark:text-green-400',
    },
    {
      label: 'Pending',
      value: commentStats?.pending,
      color: 'text-amber-600 dark:text-amber-400',
    },
    {
      label: 'Guest',
      value: commentStats?.guest,
      color: 'text-blue-600 dark:text-blue-400',
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Stats row */}
      {isPending || isError ? (
        <div>...Skeleton</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {COMMENTSATS.map((s) => (
            <div
              key={s.label}
              className="bg-card rounded-xl border border-border p-4 text-center"
            >
              <div className={cn('text-2xl font-bold', s.color)}>{s.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex items-center gap-1 bg-secondary rounded-lg p-1 flex-wrap">
          {FILTER.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all cursor-pointer',
                filter === f
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {f.toLowerCase()}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search comments…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-input-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-accent transition-all"
          />
        </div>
      </div>

      {/* Comments list */}
      <CommentsList
        search={search}
        filter={filter}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export default Comments;
