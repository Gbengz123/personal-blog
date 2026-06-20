import { Request, Response } from 'express';
import * as postService from '../services/post.service.js';
import {
  GetPostsCountOptions,
  GetPostsOptions,
} from '../services/post.service.js';
import { GetPostsQuery, PostsParams, SavePost } from '../types/post.types.js';

export async function getPosts(req: Request, res: Response) {
  const query = req.validatedQuery as GetPostsQuery;

  // field to sort by, default to createdAt
  const sortField = query.sort ?? 'createdAt';
  // page number for pagination, default to 1
  const page = query.page;
  const limit = page ? (query.limit ?? 10) : undefined;
  // number of records to skip for pagination, calculated based on page number and limit
  const skip = limit && page ? (page - 1) * limit : undefined;

  const getPostsOptions: GetPostsOptions = {
    published: query.published,
    search: query.search,

    comments: query.comments,

    orderBy: {
      field: sortField,
      direction: query.order ?? 'desc',
    },

    skip,
    limit,
  };

  const getPostsCountOptions: GetPostsCountOptions = {
    published: query.published,
    search: query.search,
  };

  const posts = await postService.getPosts(getPostsOptions);

  const includeCount = query.count ?? false;

  res.json({
    posts,
    ...(includeCount && {
      postsCount: await postService.getPostsCount(getPostsCountOptions),
    }),
  });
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

  const { title, tags, content, categoryId, contentText, published } = body;

  const post = await postService.createPost({
    title,
    content,
    published,
    tags,
    categoryId,
    contentText,
  });

  res.status(201).json(post);
}

export async function updatePost(req: Request, res: Response) {
  const params = req.validatedParams as PostsParams;
  const { id } = params;
  const { title, tags, content, categoryId, contentText, published } = req.body;

  const post = await postService.updatePost(Number(id), {
    title,
    content,
    published,
    tags,
    categoryId,
    contentText,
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
