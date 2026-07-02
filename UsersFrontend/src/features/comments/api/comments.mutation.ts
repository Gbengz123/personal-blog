import { createMutation } from '../../../shared/api/mutationFactory';
import handleError from '../../../shared/error/handleError';
import { saveGuestComment } from '../../../shared/lib/storage/guest.storage';
import { createComment } from './comments.api';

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
