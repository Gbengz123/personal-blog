import type {
  ApproveComment,
  CommentStats,
  CommentStatus,
  CommentsWithPagination,
} from '../../types/commentTypes';
import {
  ApproveCommentSchema,
  CommentStatsSchema,
  CommentsWithPaginationSchema,
} from '../../zodSchema/comment.schema';
import apiRequest from '../core/apiRequest';
import type { RequestOptions } from './posts.api';
import z from 'zod';

interface DeleteCommentOptions extends RequestOptions {
  id: number;
}

interface ApproveCommentOptions extends RequestOptions {
  id: number;
  status: CommentStatus;
}

export function getCommentsWithPagination({
  token,
  logout,
  query,
}: RequestOptions & { query: string }): Promise<CommentsWithPagination> {
  return apiRequest({
    url: `comments?${query}`,
    method: 'GET',
    schema: CommentsWithPaginationSchema,
    token,
    logout,
  });
}

export function getCommentStats({
  token,
  logout,
}: RequestOptions): Promise<CommentStats> {
  return apiRequest({
    url: 'comments/stats',
    method: 'GET',
    schema: CommentStatsSchema,
    token,
    logout,
  });
}

export function deleteComment({
  id,
  token,
  logout,
}: DeleteCommentOptions): Promise<void> {
  return apiRequest({
    url: `comments/${id}`,
    method: 'DELETE',
    schema: z.void(),
    token,
    logout,
  });
}

export function approveComment({
  id,
  status,
  token,
  logout,
}: ApproveCommentOptions): Promise<ApproveComment> {
  return apiRequest({
    url: `comments/${id}/approve`,
    method: 'PATCH',
    schema: ApproveCommentSchema,
    body: { status },
    token,
    logout,
  });
}
