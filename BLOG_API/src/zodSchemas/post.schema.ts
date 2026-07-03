import { z } from 'zod';
import hasText from '../utils/hasText.js';

export const SavePostSchema = z.object({
  id: z.number().optional(),
  title: z
    .string()
    .trim()
    .min(2, 'Title must be at least 2 characters')
    .max(200),

  content: z
    .object({
      type: z.literal('doc', 'Post content cannot be empty'),
      content: z.array(z.unknown()),
    })
    .refine((doc) => hasText(doc), { error: 'Post content cannot be empty' }),

  contentText: z.string().trim().min(1, 'Post content Text cannot be empty'),

  categoryId: z.number().min(1, 'Category is required').nullable(),

  tags: z.array(z.string()).default([]),

  published: z.boolean().default(false),

  featured: z.boolean().default(false),
});

export const GetPostsQuerySchema = z.object({
  sort: z.enum(['createdAt', 'title', 'id']).optional(),

  page: z.coerce.number().int().min(1).optional(),

  limit: z.coerce.number().int().min(1).optional(),

  order: z.enum(['asc', 'desc']).optional(),

  published: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),

  summary: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),

  search: z.string().optional(),

  pagination: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),

  commentCount: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),

  categorySlug: z.string().optional(),
});

export const PostParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const PostCommentsQuerySchema = z.object({
  order: z.enum(['asc', 'desc']).optional(),

  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().positive().max(100).default(8),

  guestCommentId: z.coerce.number().int().positive().optional(),
});
