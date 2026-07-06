import useDebounce from '../../../../hooks/useDebounce';
import type { Filter } from '../../../../pages/dashboard/page_content/Posts';
import { useAuth } from '../../../../context/auth/AuthContext';
import { useQuery } from '@tanstack/react-query';
import buildPostQuery from '../../../../utils/buildPostQuery';
import formatDate from '../../../../utils/formatDate';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, MoreHorizontal, Eye } from 'lucide-react';
import StatusBadge from '../../../ui/StatusBadge';
import type React from 'react';
import Pagination from '../../../ui/Pagination';
import { getPosts } from '../../../../api/posts/posts.api';
import { useDeletePostMutation } from '../../../../api/posts/posts.mutation';
import PostsTableSkeleton from './PostsTableSkeleton';
import type { PostWithPagination } from '../../../../types/postTypes';

interface PostsTableProps {
  setPage: React.Dispatch<React.SetStateAction<number>>;
  searchInput: string;
  filter: Filter;
  page: number;
}

function PostsTable({ searchInput, filter, page, setPage }: PostsTableProps) {
  const debouncedSearch = useDebounce(searchInput, 400);

  const queryFilters = {
    search: debouncedSearch,
    page,
    limit: 6,
    published:
      filter === 'all' ? undefined : filter === 'published' ? true : false,
  };

  const { token, logout } = useAuth();

  const deletePostMutation = useDeletePostMutation();

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      'posts',
      queryFilters.page,
      queryFilters.published,
      queryFilters.limit,
      debouncedSearch,
    ],
    queryFn: () => {
      const query = buildPostQuery(queryFilters);
      return getPosts({ token, logout, query });
    },
  });

  const posts = data?.posts ?? [];
  const pagintion: PostWithPagination['pagination'] = data?.pagination ?? {
    total: 0,
    pages: 0,
    page: 0,
    limit: 6,
  };

  return (
    <>
      {isLoading || isError ? (
        <PostsTableSkeleton rows={6} />
      ) : (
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
                {posts.map((post) => (
                  <tr
                    key={post.id}
                    className="hover:bg-secondary/30 transition-colors group"
                  >
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors line-clamp-1">
                          {post.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 md:hidden">
                          <StatusBadge
                            status={
                              post.published === true ? 'published' : 'draft'
                            }
                          />
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {post.tags.map((t) => (
                            <span
                              key={t}
                              className="text-xs bg-secondary text-muted-foreground px-1.5 py-0.5 rounded"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <StatusBadge
                        status={post.published === true ? 'published' : 'draft'}
                      />
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(post.createdAt)}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Eye size={13} />
                        {post.views.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <Link to={`/edit-post/${post.id}`}>
                          <button
                            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                        </Link>
                        <button
                          onClick={() =>
                            deletePostMutation.mutate({
                              id: String(post.id),
                              token,
                              logout,
                            })
                          }
                          disabled={deletePostMutation.isPending}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-red-50 dark:hover:bg-red-900/20 transition-all cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                        <button
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
                          title="More"
                        >
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Table footer */}
          <div className="px-5 py-4 border-t border-border flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              Showing {data.posts.length} of {pagintion.total} posts
            </p>
            {pagintion?.pages > 1 && (
              <Pagination
                page={page}
                totalPages={pagintion.pages}
                setPage={setPage}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default PostsTable;
