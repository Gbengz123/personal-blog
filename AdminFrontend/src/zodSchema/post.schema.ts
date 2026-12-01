import { z } from 'zod';
import type { JSONContent } from '@tiptap/react';
import hasText from '../utils/hasText';

// Base post schema i will be getting from my db on the admin side i won't need comments with the post
export const BasePostSchema = z.object({
  id: z.number(),
  title: z.string().min(2, 'Title cannot be empty'),
  published: z.boolean(),
  content: z
    .object({
      type: z.literal('doc', 'Post content cannot be empty'),
      content: z.array(z.custom<JSONContent>()),
    })
    .refine((doc) => hasText(doc), {
      error: 'Post content cannot be empty',
    }),
  contentText: z.string().trim(),
  tags: z.array(z.string()),
  categoryId: z.number().nullable(),
  views: z.number(),
  createdAt: z.string(),
  featured: z.boolean(),
});

export const PostSummarySchema = BasePostSchema.pick({
  id: true,
  title: true,
  published: true,
  views: true,
  createdAt: true,
});

const PaginationSchema = z.object({
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  pages: z.number().int(),
});

export const PostWithPaginationSchema = z.object({
  posts: z.array(
    BasePostSchema.pick({
      id: true,
      title: true,
      published: true,
      views: true,
      createdAt: true,
      tags: true,
    })
  ),
  pagination: PaginationSchema,
});

export const SavePostSchema = BasePostSchema.omit({
  id: true,
  views: true,
  createdAt: true,
});

// For Post Categories
export const CategorySchema = z.object({
  id: z.number(),
  name: z.string(),
});

export const CategoriesSchema = z.array(CategorySchema);
