import z from 'zod';
import { PostSummarySchema } from './post.schema';

export const StatsSchema = z.object({
  totalPosts: z.number(),
  publishedPosts: z.number(),
  draftPosts: z.number(),
  totalComments: z.number(),
  pendingReviewComments: z.number(),
  postsThisMonth: z.number(),
});

export const DashboardDataSchema = z.object({
  stats: StatsSchema,
  recentPosts: z.array(PostSummarySchema),
});
