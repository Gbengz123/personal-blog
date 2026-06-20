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
});

export const GetPostsQuerySchema = z.object({
  sort: z.enum(['createdAt', 'title', 'id']).optional(),

  page: z.coerce.number().int().min(1).optional(),

  limit: z.coerce.number().int().min(1).optional(),

  order: z.enum(['asc', 'desc']).optional(),

  published: z.coerce.boolean().optional(),

  comments: z.coerce.boolean().optional(),

  search: z.string().optional(),

  count: z.coerce.boolean().optional(),
});

export const PostParamsSchema = z.object({
  id: z.coerce.number().int().positive()
})