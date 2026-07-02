import apiRequest from '../../../shared/api/apiRequest';
import { CommentSchema } from '../../../shared/schemas/comment.schema';
import type { CreateComment } from '../../../shared/types/comment';

interface CreateCommentOptions {
  comment: CreateComment;
  token?: string;
  logout?: () => void;
}

export async function createComment({
  comment,
  token,
  logout,
}: CreateCommentOptions) {
  return apiRequest({
    url: 'comments',
    method: 'POST',
    schema: CommentSchema,
    body: comment,
    token,
    logout,
  });
}
