import z from 'zod';

export const CommentStatusSchema = z.enum(['APPROVED', 'PENDING']);

export const ApproveCommentSchema = z.object({
  status: CommentStatusSchema,
});

export const GetCommentsQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(7),

  search: z.string().optional(),

  status: CommentStatusSchema.optional(),

  authorType: z.enum(['guest', 'registered']).optional(),
});
