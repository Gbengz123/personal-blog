import handleError from '../../utils/handleError';
import { createMutation } from '../core/mutationFactory';
import { approveComment, deleteComment } from './comments.api';

export const useDeleteCommentMutation = createMutation({
  mutationFn: deleteComment,
  onError: handleError,
  messages: {
    loading: 'Deleting comment...',
    success: 'Comment deleted successfully',
    error: 'Error deleting Comment',
  },
  onSuccess: (data) => console.log(`Comment deleted successfully: ${data}`),
  invalidateQueries: [['comments'], ['commentStats']],
});

export const useApproveCommentMutation = createMutation({
  mutationFn: approveComment,
  onError: handleError,
  messages: {
    loading: 'Approving comment...',
    success: 'Comment approved successfully',
    error: 'Error approving Comment',
  },
  onSuccess: (data) => console.log(`Comment approved successfully: ${data}`),
  invalidateQueries: [['comments'], ['commentStats']],
});
