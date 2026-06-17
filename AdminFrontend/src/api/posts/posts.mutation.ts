import { createMutation } from '../core/mutationFactory';
import { createPost, deletePost, updatePost } from './posts.api';
import handleError from '../../utils/handleError';
import extractFieldErrors from '../../utils/extractFieldErrors';

export const useCreatePostMutation = createMutation({
  mutationFn: createPost,
  onError: handleError,
  messages: {
    loading: 'Creating post...',
    success: 'Post created successfully',
    extractionFn: extractFieldErrors,
  },
  invalidateQueries: [['post'], ['posts'], ['dashboard']],
});

export const useUpdatePostMutation = createMutation({
  mutationFn: updatePost,
  onError: handleError,
  messages: {
    loading: 'Updating post...',
    success: 'Post Updated successfully',
    extractionFn: extractFieldErrors,
  },
  onSuccess: (data) => console.log(`Post Updated successfully: ${data}`),
  invalidateQueries: [['post'], ['posts'], ['dashboard']],
});

export const useDeletePostMutation = createMutation({
  mutationFn: deletePost,
  messages: {
    loading: 'Deleting post...',
    success: 'Post deleted successfully',
    error: 'Error deleting post',
  },
  onError: handleError,
  onSuccess: (data) => console.log(`Post deleted successfully: ${data}`),
  invalidateQueries: [['post'], ['posts'], ['dashboard']],
});
