import { useQuery } from '@tanstack/react-query';
import useDebounce from '../../../shared/hooks/useDebounce';
import PostCard from './ui/PostCard';
import { Search } from 'lucide-react';
import Pagination from '../../../shared/components/ui/Pagination';
import { buildQueryString } from '../../../shared/utils/buildQueryString';
import { getSummaryPosts } from '../api/post.api';
import PostsGridSkeleton from '../../../shared/components/ui/Skeleton/PostGridSkeleton';

interface PostGridProps {
  search: string;
  tag?: string;
  page: number;
  setPageNum: React.Dispatch<React.SetStateAction<number>>;
}

function PostsGrid({ search, tag, page, setPageNum }: PostGridProps) {
  const debouncedSearch = useDebounce(search, 400);

  const queryFilters = {
    search: debouncedSearch,
    categorySlug: tag,
    page,
    limit: 6,
  };

  const {
    data: postData,
    isPending,
    isError,
  } = useQuery({
    queryKey: [
      'posts',
      queryFilters.search,
      queryFilters.page,
      queryFilters.limit,
      queryFilters.categorySlug,
    ],
    queryFn: () => {
      const query = buildQueryString(queryFilters);
      return getSummaryPosts(query);
    },
  });

  return (
    <>
      {isPending || isError ? (
        <PostsGridSkeleton />
      ) : (
        <>
          <section className="mx-auto mb-12 max-w-6xl px-4 sm:px-6">
            {postData.pagination.total === 0 ? (
              <div className="py-20 text-center text-muted-foreground">
                <Search size={48} className="mx-auto mb-4 opacity-30" />
                <p>No articles found. Try a different search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {postData.posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </section>
          {postData.pagination.pages > 1 && (
            <Pagination
              page={postData.pagination.page}
              setPageNum={setPageNum}
              totalPages={postData.pagination.pages}
            />
          )}
        </>
      )}
    </>
  );
}

export default PostsGrid;
