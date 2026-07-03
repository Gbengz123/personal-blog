import type z from 'zod';
import type {
  PostCommentsResponseSchema,
  postSchema,
  PostSummariesSchema,
  PostSummarySchema,
} from '../schemas/post.schema';

export type PostSummary = z.infer<typeof PostSummarySchema>;

export type Post = z.infer<typeof postSchema>;

export type PostSummaries = z.infer<typeof PostSummariesSchema>;
export type PostCommentsResponse = z.infer<typeof PostCommentsResponseSchema>;
