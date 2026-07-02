import apiRequest from '../../../shared/api/apiRequest';
import {
  CommentSchema,
  UpdateCommentSchema,
} from '../../../shared/schemas/comment.schema';
import type {
  CreateComment,
  Comment,
  UpdateComment,
} from '../../../shared/types/comment';
import z from 'zod';

interface BaseApiOptions {
  token?: string;
  logout?: () => void;
}
interface CreateCommentOptions extends BaseApiOptions {
  comment: CreateComment;
}

interface UpdateCommentOptions extends BaseApiOptions {
  commentUpdate: UpdateComment;
}

interface DeleteCommentOptions extends BaseApiOptions {
  commentId: number,
}

export async function createComment({
  comment,
  token,
  logout,
}: CreateCommentOptions): Promise<Comment> {
  return apiRequest({
    url: 'comments',
    method: 'POST',
    schema: CommentSchema,
    body: comment,
    token,
    logout,
  });
}

export async function updateComment({
  commentUpdate,
}: UpdateCommentOptions): Promise<UpdateComment> {
  return apiRequest({
    url: `comments/${commentUpdate.id}`,
    method: 'PATCH',
    schema: UpdateCommentSchema,
    body: { content: commentUpdate.content },
  });
}

export function deleteComment({ commentId}: DeleteCommentOptions): Promise<void> {
  return apiRequest({
    url: `comments/${commentId}`,
    method: 'DELETE',
    schema: z.void(),
  });
}
