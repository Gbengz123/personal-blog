import { cn } from '../../../../shared/utils/cn';
import { MessageCircle, Clock } from 'lucide-react';
import Avatar from '../../../../shared/components/ui/Avatar';
import type { PostSummary } from '../../../../shared/types/post';
import getInitials from '../../../../shared/utils/getInitials';
import formatDate from '../../../../shared/utils/formatDate';
import getReadingTime from '../../../../shared/utils/getReadingTime';
import { Link } from 'react-router-dom';

// ─── Post Card ────────────────────────────────────────────────────────────────
const categoryColors = [
  'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
  'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
  'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
];

function getCategoryColor(category: string) {
  const hash = category
    .split('')
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return categoryColors[hash % categoryColors.length];
}

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link
      to={`/posts/${post.id}`}
      className="block h-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <article className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          {post.category ? (
            <span
              className={cn(
                'rounded-full px-2.5 py-1 text-xs font-semibold',
                getCategoryColor(post.category.name) ??
                  'bg-secondary text-muted-foreground'
              )}
            >
              {post.category.name}
            </span>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <MessageCircle size={12} />
            <span>{post.commentsCount ?? 0}</span>
          </div>
        </div>

        <div>
          <h3
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mb-2 line-clamp-2 text-lg leading-snug font-semibold text-foreground transition-colors group-hover:text-accent"
          >
            {post.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.contentText}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-2">
          <div className="flex items-center gap-2">
            <Avatar
              initials={getInitials(
                `${post.author.first_name} ${post.author.last_name}`
              )}
              size="sm"
              color="accent"
            />

            <div>
              <p className="text-xs font-medium text-foreground">
                {`${post.author.first_name} ${post.author.last_name}`}
              </p>

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{formatDate(post.createdAt)}</span>
                <span>·</span>
                <Clock size={10} />
                <span>{getReadingTime(post.contentText)} min read</span>
              </div>
            </div>
          </div>

          <span className="text-xs font-semibold text-accent group-hover:underline">
            Read →
          </span>
        </div>
      </article>
    </Link>
  );
}
