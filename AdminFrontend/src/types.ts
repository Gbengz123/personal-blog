import type { JSONContent } from '@tiptap/react';

// Shared types between componenets and context
export type Admin = {
  id: number;
  fullName: string;
  role: 'admin';
};

type UserBase = {
  id: number;
  username: string;
  role: 'user';
};

export type User = Admin | UserBase;

export interface Stats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalComments: number;
  pendingReviewComments: number;
  postsThisMonth: number;
}

export interface RecentPost {
  published: boolean;
  id: number;
  title: string;
  createdAt: Date;
  views: number;
}

export interface DashboardData {
  stats: Stats;
  recentPosts: RecentPost[];
}

export type PostsQuery = {
  published?: boolean | undefined;
  search?: string;
  page?: number;
  limit?: number;
};

export type Post = {
  id?: number;
  title: string;
  published: boolean;
  content?: JSONContent;
  views?: number;
  createdAt: string;
  category?: string;
  tags?: string[];
};

export type PostWithCount = { posts: Post[]; postsCount: number };

export type Categories = {
  id: number;
  name: string;
}[];
