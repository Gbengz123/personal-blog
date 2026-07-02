import { ArrowLeft, Calendar, Clock, Eye, Link2, Mail } from 'lucide-react';
import { RiTwitterXFill } from 'react-icons/ri';
import { Link, useParams } from 'react-router-dom';
import CommentsSection from '../../features/comments/components/CommentsSection';
import Avatar from '../../shared/components/ui/Avatar';
import { useQuery } from '@tanstack/react-query';
import { getPost } from '../../features/posts/api/post.api';
import getInitials from '../../shared/utils/getInitials';
import formatDate from '../../shared/utils/formatDate';
import getReadingTime from '../../shared/utils/getReadingTime';
import Article from '../../features/posts/components/Article';

function PostPage() {
  const { id } = useParams();

  const {
    data: post,
    isPending,
    isError,
  } = useQuery({ queryKey: ['post', id], queryFn: () => getPost(Number(id)) });

  return (
    <div className="flex-1 overflow-y-auto" id="pub-scroll">
      {isPending || isError ? (
        <div>Skeleton...</div>
      ) : (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          {/* Back */}
          <Link
            to={'/'}
            className="group mb-8 flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-10">
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
                {post.category?.name ?? ''}
              </span>
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1
              style={{ fontFamily: 'var(--font-serif)' }}
              className="mb-6 text-3xl leading-tight font-bold text-foreground sm:text-4xl"
            >
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 border-b border-border pb-6">
              <div className="flex items-center gap-3">
                <Avatar
                  initials={getInitials(
                    `${post.author.first_name} ${post.author.last_name}`
                  )}
                  size="md"
                  color="accent"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {`${post.author.first_name} ${post.author.last_name}`}
                  </p>
                  <p className="text-xs text-muted-foreground">Staff Writer</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {formatDate(post.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {getReadingTime(post.contentText)}
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={12} />
                  {post.views} views
                </span>
              </div>
            </div>
          </header>

          {/* Article Body here */}
          <Article postContent={post.content} />

          {/* Share */}
          <div className="mb-12 flex items-center justify-between border-y border-border py-6">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">
                Share this article
              </span>
            </div>
            <div className="flex items-center gap-2">
              {[
                { icon: <RiTwitterXFill size={16} />, label: 'Twitter' },
                { icon: <Link2 size={16} />, label: 'Copy Link' },
                { icon: <Mail size={16} />, label: 'Email' },
              ].map(({ icon, label }) => (
                <button
                  key={label}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
                >
                  {icon}
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Comments */}
          <CommentsSection
            postId={post.id}
            comments={post.comments}
            commentCount={post.commentsCount}
          />

          {/* Related Posts */}
          {/* {related.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h3
              style={{ fontFamily: 'var(--font-serif)' }}
              className="mb-6 text-xl font-bold text-foreground"
            >
              More from {post.category}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <div
                  key={r.id}
                  className="group cursor-pointer rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <p className="mb-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={10} />
                    {r.readingTime}
                  </p>
                  <h4
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="line-clamp-2 font-semibold text-foreground transition-colors group-hover:text-accent"
                  >
                    {r.title}
                  </h4>
                </div>
              ))}
            </div>
          </section>
        )} */}
        </div>
      )}
    </div>
  );
}

export default PostPage;
