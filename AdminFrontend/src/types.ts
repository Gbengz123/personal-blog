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
