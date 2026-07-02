import { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../../../shared/components/ui/Button';
import InputField from '../../../shared/components/ui/InputField';
import {
  useCreateCommentMutation,
  useUpdateCommentMutation,
} from '../api/comments.mutation';
import { useParams } from 'react-router-dom';
import type { CreateComment, Comment } from '../../../shared/types/comment';
import { useAuth } from '../../../shared/auth/useAuth';
import { Pen, X } from 'lucide-react';
import AutoResizeTextarea from './ui/AutoResizeTextarea';

interface CommentsFormProps {
  editMode: boolean;
  userComment: Comment;
  setEditMode: (editMode: boolean) => void;
}

function CommentsForm({
  editMode,
  userComment,
  setEditMode,
}: CommentsFormProps) {
  const { user } = useAuth();

  const [name, setName] = useState<string | undefined>(
    user ? userComment.user?.username : userComment?.guest_name
  );

  const [content, setContent] = useState(
    userComment ? userComment.content : ''
  );

  const originalContent = userComment?.content ?? '';
  const hasContentChanged = content.trim() !== originalContent.trim();

  const { id } = useParams();

  const createCommentMutation = useCreateCommentMutation();
  const updateCommentMutation = useUpdateCommentMutation();

  const isDisabled = editMode
    ? !content.trim() || !hasContentChanged || updateCommentMutation.isPending
    : !name?.trim() || !content.trim() || createCommentMutation.isPending;

  const comment: CreateComment = {
    postId: Number(id),
    content,
    guest_name: name,
  };

  function handleSubmit(comment: CreateComment) {
    if (editMode) {
      updateCommentMutation.mutate({
        commentUpdate: { id: userComment.id, content: comment.content },
      });
    } else {
      createCommentMutation.mutate({ comment });
    }

    setEditMode(false);
  }

  return (
    <div className="relative rounded-xl border border-border bg-secondary/50 p-6">
      <h4 className="mb-4 text-base font-semibold text-foreground">
        {editMode ? (
          <div className="flex items-center gap-2">
            <Pen size={15} /> Edit
          </div>
        ) : (
          'Leave a comment'
        )}
      </h4>

      {editMode && (
        <button
          type="button"
          onClick={() => {
            setContent(userComment.content);
            if (!user) {
              setName(userComment.guest_name);
            }
            setEditMode(false);
          }}
          className="absolute top-4 right-5 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="Close edit mode"
        >
          <X size={18} />
        </button>
      )}

      <div className="space-y-4">
        {(!editMode || !userComment) && !user && (
          <InputField
            label="Your name"
            placeholder="e.g. Alex Johnson"
            value={name}
            onChange={setName}
            id="comment-name"
          />
        )}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Comment</label>
          <AutoResizeTextarea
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
            onClick={() => handleSubmit(comment)}
            disabled={isDisabled}
          >
            <Send size={14} /> Post Comment
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CommentsForm;
