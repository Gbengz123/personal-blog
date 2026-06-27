import type { Comment } from '../../../../shared/types/post';
import { cn } from '../../../../shared/utils/cn';
import Avatar from '../../../../shared/components/ui/Avatar';
import { MessageCircle, Clock, Heart } from 'lucide-react';
import getInitials from '../../../../shared/utils/getInitials';
import { formatTimeAgo } from '../../../../shared/utils/formatTimeAgo';

function CommentsSection({
  comments,
  commentCount,
}: {
  comments: Comment[];
  commentCount: number;
}) {
  return (
    <section>
      <h3
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground"
      >
        <MessageCircle size={20} className="text-accent" />
        {commentCount} Comments
      </h3>

      {/* Comment List */}
      <div className="mb-10 space-y-4">
        {comments.map((c) => (
          <div
            key={c.id}
            className={cn(
              'flex gap-4 p-5 rounded-xl border transition-colors',
              c.status === 'APPROVED'
                ? 'bg-card border-border'
                : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40'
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
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {c.user ? c.user.username : c.guest_name}
                </span>
                {c.user && (
                  <span className="rounded bg-accent/10 px-1.5 py-0.5 text-xs text-accent">
                    Member
                  </span>
                )}
                {c.status === 'PENDING' && (
                  <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-xs text-amber-700 dark:border-amber-700/50 dark:bg-amber-900/40 dark:text-amber-400">
                    <Clock size={10} />
                    Awaiting moderation
                  </span>
                )}
                <span className="ml-auto text-xs text-muted-foreground">
                  {formatTimeAgo(c.createdAt)}
                </span>
              </div>
              <p
                className={cn(
                  'text-sm leading-relaxed',
                  c.status === 'APPROVED'
                    ? 'text-foreground'
                    : 'text-foreground/60'
                )}
              >
                {c.content}
              </p>
              {c.status === 'APPROVED' && (
                <div className="mt-3 flex items-center gap-3">
                  <button className="flex cursor-pointer items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-accent">
                    <Heart size={12} />
                    Reply
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Comment */}
      {/* <div className="rounded-xl border border-border bg-secondary/50 p-6">
        <h4 className="mb-4 text-base font-semibold text-foreground">
          Leave a comment
        </h4>
        {submitted ? (
          <div className="flex items-center gap-3 py-4 text-sm text-muted-foreground">
            <CheckCircle size={18} className="text-green-500" />
            Your comment has been submitted for review. Thank you!
          </div>
        ) : (
          <div className="space-y-4">
            <InputField
              label="Your name"
              placeholder="e.g. Alex Johnson"
              value={name}
              onChange={setName}
              id="comment-name"
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-foreground">
                Comment
              </label>
              <textarea
                rows={4}
                placeholder="Share your thoughts..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full resize-none rounded-lg border border-border bg-input-background px-4 py-2.5 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-ring/30 focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Comments are moderated and may take a moment to appear.
              </p>
              <Btn
                variant="accent"
                size="sm"
                onClick={() => setSubmitted(true)}
                disabled={!name.trim() || !body.trim()}
              >
                <Send size={14} /> Post Comment
              </Btn>
            </div>
          </div>
        )}
      </div> */}
    </section>
  );
}

export default CommentsSection;
