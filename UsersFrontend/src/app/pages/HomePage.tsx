import { useState } from 'react';
import { Search, BookOpen, Clock, Pen } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getHome } from '../../features/home/api/home.api';
import { cn } from '../../shared/utils/cn';
import { Link } from 'react-router-dom';
import Avatar from '../../shared/components/ui/Avatar';
import getInitials from '../../shared/utils/getInitials';
import getReadingTime from '../../shared/utils/getReadingTime';
import formatDate from '../../shared/utils/formatDate';
import PostsGrid from '../../features/posts/components/PostsGrid';
import FeaturedPostSkeleton from '../../shared/components/ui/Skeleton/FeaturedPostSkeleton';
import CategoryFilterSkeleton from '../../shared/components/ui/Skeleton/CategoryFilterSkeleton';

function HomePage() {
  const [search, setSearch] = useState('');
  const [page, setPageNum] = useState(1);
  const [activeTag, setActiveTag] = useState<string | undefined>(undefined);

  const {
    data: homeData,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['home'],
    queryFn: getHome,
  });

  const { categories = [], featured = null } = homeData ?? {};

  const TAGS = [
    { name: 'All', slug: undefined },
    ...categories.map((c) => ({
      name: c.name,
      slug: c.slug,
    })),
  ];

  return (
    <div id="pub-scroll" className="flex-1 overflow-y-auto">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold tracking-widest text-accent uppercase">
            Ideas Worth Sharing
          </span>
          <h1
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mb-4 text-4xl leading-tight font-bold text-foreground sm:text-5xl"
          >
            Thinking Out Loud
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Essays on engineering craft, design thinking, and the art of
            building software well.
          </p>
        </div>
        {/* Search */}
        <div className="relative mx-auto max-w-xl">
          <Search
            size={18}
            className="absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveTag(undefined);
              setPageNum(1);
            }}
            className="w-full rounded-xl border border-border bg-card py-3 pr-4 pl-12 text-sm text-foreground shadow-sm transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none"
          />
        </div>
      </section>

      {/* Featured Post */}
      {!search && search.length < 1 && page === 1 && (
        <>
          {isPending || isError
            ? <FeaturedPostSkeleton />
            : featured && (
                <section className="mx-auto mb-12 max-w-6xl px-4 sm:px-6">
                  <Link
                    to={`/posts/${featured?.id}`}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:shadow-md md:flex-row"
                  >
                    <div className="flex min-h-48 items-center justify-center bg-linear-to-br from-accent/20 via-secondary to-muted p-12 md:w-2/5">
                      <div className="flex size-20 items-center justify-center rounded-2xl bg-accent/20">
                        <BookOpen size={36} className="text-accent" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-4 p-8">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                          Featured
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {featured?.category ? featured.category.name : ''}
                        </span>
                      </div>
                      <h2
                        style={{ fontFamily: 'var(--font-serif)' }}
                        className="text-2xl leading-tight font-bold text-foreground transition-colors group-hover:text-accent sm:text-3xl"
                      >
                        {featured?.title}
                      </h2>
                      <p className="line-clamp-2 leading-relaxed text-muted-foreground">
                        {featured?.contentText}
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Avatar
                            initials={getInitials(
                              `${featured?.author.first_name} ${featured?.author.last_name}`
                            )}
                            size="sm"
                            color="accent"
                          />
                          <span className="text-sm font-medium">
                            {featured?.author.first_name +
                              ' ' +
                              featured?.author.last_name}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {formatDate(featured?.createdAt)}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock size={12} />
                          {getReadingTime(featured?.contentText)} min read
                        </span>
                      </div>
                    </div>
                  </Link>
                </section>
              )}
        </>
      )}

      {/* Category Filter */}
      <section className="mx-auto mb-8 max-w-6xl px-4 sm:px-6">
        <div className="flex scrollbar-none gap-2 overflow-x-auto pb-2">
          {isPending || isError ? (
            <CategoryFilterSkeleton />
          ) : (
            TAGS.map((tag) => (
              <button
                key={tag.slug ?? 'all'}
                onClick={() => {
                  setActiveTag(tag.slug);
                  setPageNum(1);
                }}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer',
                  activeTag === tag.slug
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20'
                )}
              >
                {tag.name}
              </button>
            ))
          )}
        </div>
      </section>

      {/* Post Grid */}
      <PostsGrid
        page={page}
        setPageNum={setPageNum}
        search={search}
        tag={activeTag}
      />

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-lg bg-accent">
              <Pen size={13} className="text-white" />
            </div>
            <span
              style={{ fontFamily: 'var(--font-serif)' }}
              className="font-semibold text-foreground"
            >
              DBlog
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 DBlog. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['Twitter', 'RSS', 'About'].map((l) => (
              <button
                key={l}
                className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}


export default HomePage;
