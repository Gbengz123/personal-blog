import type {
  DashboardData,
  PostWithPagination,
  SavePost,
} from '../../types/postTypes';
import apiRequest from '../core/apiRequest';
import {
  PostWithPaginationSchema,
  SavePostSchema,
} from '../../zodSchema/post.schema';
import { DashboardDataSchema } from '../../zodSchema/dashboard.schema';
import z from 'zod';

export interface RequestOptions {
  token: string | null;
  logout: () => void;
}

export interface GetSavePostOptions extends RequestOptions {
  id: string;
}

export interface CreatePostOptions extends RequestOptions {
  post: SavePost;
}

export interface getPostOptions extends RequestOptions {
  query: string;
}

export interface UpdatePostOptions extends CreatePostOptions {
  id: string;
}

export type DeletePostOptions = Omit<UpdatePostOptions, 'post'>;

export async function getPosts({
  token,
  logout,
  query,
}: getPostOptions): Promise<PostWithPagination> {
  return apiRequest({
    url: `posts?${query}&summary=true&pagination=true`,
    method: 'GET',
    schema: PostWithPaginationSchema,
    token,
    logout,
  });
}

export async function getSavePost({
  id,
  token,
  logout,
}: GetSavePostOptions): Promise<SavePost> {
  return apiRequest({
    url: `posts/edit-post/${id}`,
    method: 'GET',
    schema: SavePostSchema,
    token,
    logout,
  });
}

export async function createPost({
  post,
  token,
  logout,
}: CreatePostOptions): Promise<SavePost> {
  return apiRequest({
    url: 'posts/create',
    method: 'POST',
    body: post,
    schema: SavePostSchema,
    token,
    logout,
  });
}

export async function updatePost({
  id,
  post,
  token,
  logout,
}: UpdatePostOptions): Promise<SavePost> {
  return apiRequest({
    url: `posts/edit-post/${id}`,
    method: 'PATCH',
    schema: SavePostSchema,
    body: post,
    token,
    logout,
  });
}

export async function deletePost({
  id,
  token,
  logout,
}: DeletePostOptions): Promise<void> {
  return apiRequest({
    url: `posts/${id}`,
    method: 'DELETE',
    schema: z.void(),
    token,
    logout,
  });
}

export async function getDahsboard({
  token,
  logout,
}: RequestOptions): Promise<DashboardData> {
  return apiRequest({
    url: 'dashboard',
    method: 'GET',
    schema: DashboardDataSchema,
    token,
    logout,
  });
}
