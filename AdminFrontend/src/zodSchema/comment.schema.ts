import { z } from 'zod';
import { PaginationSchema } from './common.schema';

export const CommentUserSchema = z.object({
  id: z.number(),
  username: z.string(),
});

export const CommentPostSchema = z.object({
  id: z.number(),
  title: z.string(),
});

export const CommentStatusSchema = z.enum(['APPROVED', 'PENDING']);

export const ApproveCommentSchema = z.object({
  status: CommentStatusSchema,
});

export const CommentSchema = z.object({
  id: z.number(),
  content: z.string(),
  guest_name: z.string().nullable(),
  createdAt: z.string().or(z.date()),

  status: CommentStatusSchema,

  user: CommentUserSchema.nullable(),
  post: CommentPostSchema,
});

export const CommentsWithPaginationSchema = z.object({
  comments: z.array(CommentSchema),

  pagination: PaginationSchema,
});

export const CommentStatsSchema = z.object({
  total: z.number(),
  approved: z.number(),
  pending: z.number(),
  guest: z.number(),
});
