import z from 'zod';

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

export const PostSummarySchema = z.object({
  id: z.number().int().positive(),
  title: z.string(),
  contentText: z.string(),
  createdAt: z.iso.datetime(),
  category: CategorySchema.nullable(),
  author: AuthorSchema,
  commentCount: z.number().optional(),
});

export const PaginationSchema = z.object({
  total: z.number(),
  page: z.number(),
  limit: z.number(),
  pages: z.number(),
})

export const PostSummariesSchema = z.object({
  posts: z.array(PostSummarySchema),
  pagination: PaginationSchema,
});
