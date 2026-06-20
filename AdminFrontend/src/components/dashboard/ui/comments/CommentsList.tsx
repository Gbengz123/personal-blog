import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../../context/auth/AuthContext';
import useDebounce from '../../../../hooks/useDebounce';
import type { CommentsFilter } from '../../../../pages/dashboard/page_content/Comments';
import type { CommentsQuery } from '../../../../types/commentTypes';
import { getCommentsWithPagination } from '../../../../api/posts/comments.api';
import buildCommentsQuery from '../../../../utils/buildCommentsQuery';
import { MessageSquare, FileText, Check, Trash2 } from 'lucide-react';
import { cn } from '../../../../utils/cn';
import Avatar from '../../../ui/Avatar';
import Badge from '../../../ui/Badge';
import getInitials from '../../../../utils/getInitials';
import { formatTimeAgo } from '../../../../utils/formatTimeAgo';
import {
  useDeleteCommentMutation,
  useApproveCommentMutation,
} from '../../../../api/posts/comments.mutation';
import { useEffect } from 'react';
import { appAlert } from '../../../../lib/toast/appAlert';
import Pagination from '../../../ui/Pagination';
import paginationRange from '../../../../utils/paginationRange';
import CommentsListSkeleton from './CommentsListSkeleton';

interface CommentsListProps {
  search: string;
  filter: CommentsFilter;
  page: number;
  setPage: (page: number) => void;
}

function CommentsList({
  search,
  filter,
  page = 1,
  setPage,
}: CommentsListProps) {
  const { token, logout } = useAuth();
  const debouncedSearch = useDebounce(search);
  const status =
    filter === 'APPROVED' || filter === 'PENDING' ? filter : undefined;
  const authorType =
    filter === 'guest' || filter === 'registered' ? filter : undefined;

  const commentDeleteMutation = useDeleteCommentMutation();
  const commentApproveMutation = useApproveCommentMutation();

  const query: CommentsQuery = {
    page,
    limit: 7,
    search: debouncedSearch,
    status,
    authorType,
  };

  const { data, isPending, isError } = useQuery({
    queryKey: [
      'comments',
      query.page,
      query.limit,
      query.search,
      query.authorType,
      query.status,
    ],
    queryFn: () => {
      const commentsQuery = buildCommentsQuery(query);
      return getCommentsWithPagination({ token, logout, query: commentsQuery });
    },
  });

  useEffect(() => {
    if (isError) {
      appAlert.error('Failed to load comment stats');
    }
  }, [isError]);

  const pRange = paginationRange(
    data?.pagination.page,
    data?.pagination.limit,
    data?.pagination.total
  );
  return (
    <>
      {isPending || isError ? (
        <CommentsListSkeleton rows={4} />
      ) : (
        <div className="bg-card rounded-xl border border-border divide-y divide-border overflow-hidden">
          {data.comments.length === 0 ? (
            <div className="py-16 text-center text-muted-foreground">
              <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No comments match your filter.</p>
            </div>
          ) : (
            data.comments.map((c) => {
              return (
                <div
                  key={c.id}
                  className={cn(
                    'p-5 flex items-start gap-4 hover:bg-secondary/20 transition-colors',
                    c.status === 'PENDING' &&
                      'bg-amber-50/50 dark:bg-amber-900/10'
                  )}
                >
                  <Avatar
                    initials={
                      c.user
                        ? getInitials(c.user.username)
                        : getInitials(c.guest_name)
                    }
                    size="md"
                    color={c.user ? 'accent' : 'default'}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-foreground">
                        {c.user ? c.user.username : c.guest_name}
                      </span>
                      {c.user ? (
                        <Badge variant="info">Member</Badge>
                      ) : (
                        <Badge>Guest</Badge>
                      )}
                      {c.status === 'APPROVED' ? (
                        <Badge variant="success">Approved</Badge>
                      ) : (
                        <Badge variant="warning">Pending</Badge>
                      )}
                      <span className="text-xs text-muted-foreground ml-auto">
                        {formatTimeAgo(c.createdAt)}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                      <FileText size={11} />
                      On: <span className="italic">{c.post.title}</span>
                    </p>

                    <p className="text-sm text-foreground leading-relaxed">
                      {c.content}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center gap-1 shrink-0">
                    {c.status === 'PENDING' && (
                      <button
                        onClick={() =>
                          commentApproveMutation.mutate({
                            id: c.id,
                            status: 'APPROVED',
                            token,
                            logout,
                          })
                        }
                        className="w-8 h-8 flex items-center justify-center rounded-lg text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all cursor-pointer"
                        title="Approve"
                      >
                        <Check size={15} />
                      </button>
                    )}
                    <button
                      onClick={() =>
                        commentDeleteMutation.mutate({
                          id: c.id,
                          token,
                          logout,
                        })
                      }
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })
          )}

          {/* Paginnation */}
          <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              Showing {pRange.start}-{pRange.end} of {data.pagination.total}{' '}
              comments
            </p>
            {data.pagination.total > 1 && (
              <Pagination
                page={data.pagination.page}
                totalPages={data.pagination.pages}
                setPage={setPage}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default CommentsList;
