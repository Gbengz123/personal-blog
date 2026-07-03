import z from 'zod';
import { CommentSchema } from './comment.schema';

export const CategorySchema = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
});

export const AuthorSchema = z.object({
  first_name: z.string(),
  last_name: z.string(),
  email: z.email(),
});

export const postSchema = z.object({
  id: z.number(),
  title: z.string(),
  category: CategorySchema.nullable(),
  tags: z.array(z.string()),
  //TipTap JSON
  content: z.record(z.string(), z.unknown()),

  contentText: z.string(),
  views: z.number().int().nonnegative(),
  createdAt: z.coerce.date(),
  featured: z.boolean(),
  author: AuthorSchema,
  commentsCount: z.number().int().nonnegative().optional(),
});

export const PostSummarySchema = postSchema.pick({
  id: true,
  title: true,
  contentText: true,
  createdAt: true,
  category: true,
  author: true,
  commentsCount: true,
});

export const PaginationSchema = z.object({
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  pages: z.number(),
});

export const PostSummariesSchema = z.object({
  posts: z.array(PostSummarySchema),
  pagination: PaginationSchema,
});

export const PostCommentsResponseSchema = z.object({
  comments: z.array(CommentSchema),
  userComment: CommentSchema.nullable(),
  pagination: PaginationSchema,
});
