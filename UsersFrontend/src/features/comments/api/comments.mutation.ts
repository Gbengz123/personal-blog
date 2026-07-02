import { createMutation } from '../../../shared/api/mutationFactory';
import handleError from '../../../shared/error/handleError';
import { saveGuestComment } from '../../../shared/lib/storage/guest.storage';
import { createComment, updateComment, deleteComment } from './comments.api';

export const useCreateCommentMutation = createMutation({
  mutationFn: createComment,
  onError: handleError,
  onSuccess: (comment) => {
    if (comment.guest_name) saveGuestComment(comment.postId, comment.id);
    console.log(`comment created succesfully: ${comment}`);
  },
  messages: {
    success: 'Comment Created Succesfully',
    loading: 'Creating Comment',
    error: 'Error Creating comment',
  },
  invalidateQueries: [['post'], ['posts'], ['home']],
});

export const useUpdateCommentMutation = createMutation({
  mutationFn: updateComment,
  onError: handleError,
  onSuccess: () => console.log(`Comment updated succesfuly`),
  messages: {
    success: 'Comment updated succesfuly',
    loading: 'Updating comment',
  },
  invalidateQueries: [['post'], ['posts'], ['home']],
});

export const useDeleteCommentMutation = createMutation({
  mutationFn: deleteComment,
  onError: handleError,
  messages: {
    loading: 'Deleting comment...',
    success: 'Comment deleted successfully',
    error: 'Error deleting Comment',
  },
  onSuccess: (data) => {
    console.log(`Comment deleted successfully: ${data}`);
  },
  invalidateQueries: [['post'], ['posts'], ['home']],
});
