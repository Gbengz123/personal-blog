import { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../../../shared/components/ui/Button';
import InputField from './ui/InputField';
import { useCreateCommentMutation } from '../api/comments.mutation';
import { useParams } from 'react-router-dom';
import type { CreateComment } from '../../../shared/types/comment';

function CommentsForm() {
  const [name, setName] = useState<string | undefined>(undefined);
  const [content, setContent] = useState('');
  const { id } = useParams();

  const createCommentMutation = useCreateCommentMutation();

  const comment: CreateComment = {
    postId: Number(id),
    content,
    guest_name: name,
  };

  function handleSubmit(comment: CreateComment) {
    createCommentMutation.mutate({ comment });
  }

  return (
    <div className="rounded-xl border border-border bg-secondary/50 p-6">
      <h4 className="mb-4 text-base font-semibold text-foreground">
        Leave a comment
      </h4>

      <div className="space-y-4">
        <InputField
          label="Your name"
          placeholder="e.g. Alex Johnson"
          value={name}
          onChange={setName}
          id="comment-name"
        />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Comment</label>
          <textarea
            rows={4}
            placeholder="Share your thoughts..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full resize-none rounded-lg border border-border bg-input-background px-4 py-2.5 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-ring/30 focus:outline-none"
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
            disabled={
              !name?.trim() ||
              !content.trim() ||
              createCommentMutation.isPending
            }
          >
            <Send size={14} /> Post Comment
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CommentsForm;
