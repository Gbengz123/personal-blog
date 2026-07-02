import z from 'zod';

export const commentUserSchema = z.object({
  id: z.number(),
  username: z.string(),
});

export const CommentSchema = z.object({
  id: z.number().int(),
  guest_name: z.string().nullable(),
  user: commentUserSchema.nullable(),
  content: z.string(),
  createdAt: z.coerce.date(),
  postId: z.number().int(),
  status: z.enum(['PENDING', 'APPROVED']),
});

export const UpdateCommentSchema = z.object({
  id: z.number().int(),
  content: z.string(),
});
