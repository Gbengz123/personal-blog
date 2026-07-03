import { Request, Response } from 'express';
import * as postService from '../services/prisma/post.service.js';
import { GetPostsOptions } from '../services/prisma/post.service.js';
import {
  GetPostsQuery,
  PostCommentsQuery,
  PostsParams,
  SavePost,
} from '../types/post.types.js';

export async function getPosts(req: Request, res: Response) {
  const query = req.validatedQuery as GetPostsQuery;

  // field to sort by, default to createdAt
  const sortField = query.sort;
  // page number for pagination, default to 1
  const page = query.page;
  const limit = query.limit;

  const getPostsOptions: GetPostsOptions = {
    published: query.published,
    search: query.search,

    summary: query.summary,

    orderBy: {
      field: sortField,
      direction: query.order,
    },

    categorySlug: query.categorySlug,
    pagination: query.pagination,
    commentCount: query.commentCount,

    page,
    limit,
  };
  const postsData = await postService.getPosts(getPostsOptions);

  res.json(postsData);
}

export async function getPostById(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const { id } = params;
  const post = await postService.getPostById(id);

  // Get the client's IP address from the request headers or socket
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  if (!req.originalUrl.includes('admin'))
    postService.updateView(String(ip), Number(id));

  if (!post) {
    return res.status(404).json({ type: 'api', message: 'Post not found' });
  }

  res.json(post);
}

export async function getPostComments(req: Request, res: Response) {
  const { id } = req.validatedParams as PostsParams;
  const { order, page, limit, guestCommentId } =
    req.validatedQuery as PostCommentsQuery;

  const userId = req.user?.id;

  const commentsData = await postService.getPostComments({
    postId: id,
    order,
    page,
    limit,
    guestCommentId,
    userId,
  });

  res.json(commentsData);
}

export async function getSavePostData(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const { id } = params;
  const savePostData = await postService.getSavePostData(Number(id));

  if (!savePostData)
    return res.status(404).json({ type: 'api', message: 'Post not found' });

  res.json(savePostData);
}

export async function createPost(req: Request, res: Response) {
  const body = req.validatedBody as SavePost;

  const { title, tags, content, categoryId, contentText, published, featured } =
    body;

  const post = await postService.createPost({
    title,
    content,
    published,
    tags,
    categoryId,
    contentText,
    featured,
  });

  res.status(201).json(post);
}

export async function updatePost(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const body = req.validatedBody as SavePost;
  const { id } = params;
  const { title, tags, content, categoryId, contentText, published, featured } =
    body;

  const post = await postService.updatePost(id, {
    title,
    content,
    published,
    tags,
    categoryId,
    contentText,
    featured,
  });

  if (!post) {
    return res.status(404).json({ type: 'api', message: 'Post not found' });
  }

  res.json(post);
}

export async function deletePost(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const { id } = params;

  const post = await postService.deletePost(Number(id));

  if (!post) {
    return res.status(404).json({ type: 'api', message: 'Post not found' });
  }

  res.status(204).send();
}

export async function getCategories(req: Request, res: Response) {
  const categories = await postService.getCategories();

  res.json(categories);
}
