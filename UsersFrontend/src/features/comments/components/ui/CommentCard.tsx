import { useEffect, useRef, useState } from 'react';
import { Clock, EllipsisVertical, Heart, Pencil, Trash2 } from 'lucide-react';

import Avatar from '../../../../shared/components/ui/Avatar';
import type { Comment } from '../../../../shared/types/comment';
import { cn } from '../../../../shared/utils/cn';
import getInitials from '../../../../shared/utils/getInitials';
import { formatTimeAgo } from '../../../../shared/utils/formatTimeAgo';
import { useDeleteCommentMutation } from '../../api/comments.mutation';
import { removeGuestComment } from '../../../../shared/lib/storage/guest.storage';
import { useParams } from 'react-router-dom';

interface CommentCardProps {
  comment: Comment;
  isOwner?: boolean;
  setEditMode?: (editMode: boolean) => void;
  onDelete?: (comment: Comment) => void;
}

function CommentCard({
  comment,
  isOwner = false,
  setEditMode,
}: CommentCardProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { id } = useParams();

  const deleteCommentMutation = useDeleteCommentMutation();

  const handleDelete = () => {
    deleteCommentMutation.mutate({ commentId: comment.id });
    if (deleteCommentMutation.isSuccess) removeGuestComment(Number(id));
  };

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      className={cn(
        'group flex gap-4 rounded-xl border p-5 transition-colors',
        isOwner && comment.status === 'APPROVED'
          ? 'border-accent/40 bg-accent/5'
          : 'border-border bg-card'
      )}
    >
      <Avatar
        initials={
          comment.user
            ? getInitials(comment.user.username)
            : getInitials(comment.guest_name ?? '')
        }
        size="md"
        color={comment.user ? 'accent' : 'default'}
      />

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {comment.user ? comment.user.username : comment.guest_name}
              </span>

              {comment.user && (
                <span className="rounded bg-accent/10 px-1.5 py-0.5 text-xs text-accent">
                  Member
                </span>
              )}

              {isOwner && (
                <span className="rounded bg-primary/10 px-1.5 py-0.5 text-xs text-primary">
                  You
                </span>
              )}

              {comment.status === 'PENDING' && (
                <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-100 px-2 py-0.5 text-xs text-amber-700 dark:border-amber-700/50 dark:bg-amber-900/40 dark:text-amber-400">
                  <Clock size={10} />
                  Awaiting moderation
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-muted-foreground">
              {formatTimeAgo(comment.createdAt)}
            </p>
          </div>

          {isOwner && (
            <div ref={menuRef} className="relative">
              <button
                onClick={() => setOpen((o) => !o)}
                className="cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <EllipsisVertical size={16} />
              </button>

              {open && (
                <div className="absolute top-full right-0 z-20 mt-2 w-40 overflow-hidden rounded-lg border border-border bg-popover shadow-lg">
                  <button
                    onClick={() => {
                      setOpen(false);
                      setEditMode?.(true);
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
                  >
                    <Pencil size={14} />
                    Edit comment
                  </button>

                  <button
                    onClick={() => {
                      setOpen(false);
                      handleDelete();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <Trash2 size={14} />
                    Delete comment
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <p
          className={cn(
            'text-sm leading-relaxed',
            comment.status === 'APPROVED'
              ? 'text-foreground'
              : 'text-foreground/60'
          )}
        >
          {comment.content}
        </p>

        {comment.status === 'APPROVED' && (
          <div className="mt-3 flex items-center gap-3">
            <button className="flex cursor-pointer items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-accent">
              <Heart size={12} />
              Reply
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CommentCard;
