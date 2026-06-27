import type { JSONContent } from '@tiptap/react';
import { z } from 'zod';
import {
  BasePostSchema,
  CategoriesSchema,
  PostSummarySchema,
  PostWithPaginationSchema,
  SavePostSchema,
} from '../zodSchema/post.schema';
import type {
  DashboardDataSchema,
  StatsSchema,
} from '../zodSchema/dashboard.schema';

export type Stats = z.infer<typeof StatsSchema>;

export type PostSummary = z.infer<typeof PostSummarySchema>;

export type DashboardData = z.infer<typeof DashboardDataSchema>;

export type PostsQuery = {
  published?: boolean | undefined;
  search?: string;
  page?: number;
  limit?: number;
};

export type Post = Omit<z.infer<typeof BasePostSchema>, 'content'> & {
  content: JSONContent;
};

export type SavePost = Omit<z.infer<typeof SavePostSchema>, 'content'> & {
  content: JSONContent;
};

export type PostWithPagination = z.infer<typeof PostWithPaginationSchema>;

export type Categories = z.infer<typeof CategoriesSchema>;
