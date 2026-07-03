import { useState } from 'react';
import { Send, Pen, X } from 'lucide-react';
import Button from '../../../shared/components/ui/Button';
import InputField from '../../../shared/components/ui/InputField';
import {
  useCreateCommentMutation,
  useUpdateCommentMutation,
} from '../api/comments.mutation';
import { useParams } from 'react-router-dom';
import type { CreateComment, Comment } from '../../../shared/types/comment';
import { useAuth } from '../../../shared/auth/useAuth';
import AutoResizeTextarea from './ui/AutoResizeTextarea';
import { saveGuestComment } from '../../../shared/lib/storage/guest.storage';

interface CommentsFormProps {
  editMode: boolean;
  userComment: Comment | null;
  setEditMode: (editMode: boolean) => void;
  postId: number;
  onSuccess?: () => void;
}

function getDisplayName(
  user: ReturnType<typeof useAuth>['user'],
  userComment: Comment | null
): string {
  // Authenticated user — derive display name from their profile
  if (user) {
    return user.role === 'admin' ? user.fullName : user.username;
  }
  // Guest in edit mode — restore their previously submitted name
  if (userComment?.guest_name) {
    return userComment.guest_name;
  }
  // Guest creating a new comment — start blank
  return '';
}

function CommentsForm({
  editMode,
  userComment,
  setEditMode,
  postId,
  onSuccess,
}: CommentsFormProps) {
  const { user, token, logout } = useAuth();
  const { id } = useParams();

  const [name, setName] = useState<string>(() =>
    getDisplayName(user, userComment)
  );
  const [content, setContent] = useState<string>(userComment?.content ?? '');

  const originalContent = userComment?.content ?? '';
  const hasContentChanged = content.trim() !== originalContent.trim();

  const createCommentMutation = useCreateCommentMutation();
  const updateCommentMutation = useUpdateCommentMutation();

  const isDisabled = editMode
    ? !content.trim() || !hasContentChanged || updateCommentMutation.isPending
    : !name.trim() || !content.trim() || createCommentMutation.isPending;

  function handleCancel() {
    // Restore original values on cancel
    setContent(userComment?.content ?? '');
    setName(getDisplayName(user, userComment));
    setEditMode(false);
  }

  function handleSubmit() {
    if (editMode) {
      if (!userComment) return;

      updateCommentMutation.mutate(
        { commentUpdate: { id: userComment.id, content: content.trim() } },
        {
          onSuccess: () => {
            setEditMode(false);
            onSuccess?.();
          },
        }
      );
    } else {
      const newComment: CreateComment = {
        postId: Number(id) || postId,
        content: content.trim(),
        guest_name: !user ? name.trim() : undefined,
      };

      createCommentMutation.mutate(
        { comment: newComment, token, logout },
        {
          onSuccess: (data) => {
            setContent('');
            if (!user) {
              setName('');
              // Persist the new comment id so this guest is recognized
              // as the owner on the next fetch (getGuestCommentId(postId)).
              saveGuestComment(postId, data.id);
            }
            onSuccess?.();
          },
        }
      );
    }
  }

  const isPending = editMode
    ? updateCommentMutation.isPending
    : createCommentMutation.isPending;

  return (
    <div className="relative rounded-xl border border-border bg-secondary/50 p-6">
      <h4 className="mb-4 text-base font-semibold text-foreground">
        {editMode ? (
          <div className="flex items-center gap-2">
            <Pen size={15} />
            Edit comment
          </div>
        ) : (
          'Leave a comment'
        )}
      </h4>

      {editMode && (
        <button
          type="button"
          onClick={handleCancel}
          className="absolute top-4 right-5 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Cancel editing"
        >
          <X size={18} />
        </button>
      )}

      <div className="space-y-4">
        {/* Guest name field — only for unauthenticated users creating a new comment */}
        {!user && !editMode && (
          <InputField
            label="Your name"
            placeholder="e.g. Alex Johnson"
            value={name}
            onChange={setName}
            id="comment-name"
          />
        )}

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="comment-content"
            className="text-sm font-medium text-foreground"
          >
            Comment
          </label>
          <AutoResizeTextarea
            id="comment-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts..."
            minRows={4}
            maxRows={12}
            maxLength={500}
          />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Comments are moderated and may take a moment to appear.
          </p>
          <Button
            variant="accent"
            size="sm"
            onClick={handleSubmit}
            disabled={isDisabled}
          >
            {isPending ? (
              'Posting…'
            ) : (
              <>
                <Send size={14} />
                {editMode ? 'Save changes' : 'Post comment'}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CommentsForm;
