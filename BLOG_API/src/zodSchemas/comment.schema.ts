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

export const CommentContentSchema = z
  .string({
    error: 'Comment is required.',
  })
  .trim()
  .min(1, 'Comment cannot be empty.')
  .max(500, 'Comment cannot exceed 500 characters.');

export const CreateCommentSchema = z.object({
  postId: z
    .number({
      error: 'Post ID is required.',
    })
    .int()
    .positive('Invalid post ID.'),

  content: CommentContentSchema,

  guest_name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(50, 'Name cannot exceed 30 characters.')
    .optional(),
});

export const UpdateCommentSchema = z.object({ content: CommentContentSchema });


