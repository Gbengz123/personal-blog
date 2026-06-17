import prisma from '../db/db.js';
import { Post, Comments } from '@prisma/client';
import { SavePost } from '../zodSchemas/post.schema.js';
import { InputJsonValue } from '@prisma/client/runtime/library';

type PostwithComment = Omit<Post, 'contentText'> & { comments: Comments[] };

export const allowedSortFields = ['createdAt', 'title', 'id'] as const;
export type SortField = (typeof allowedSortFields)[number];
export interface GetPostsOptions {
  published?: boolean;
  search?: string;
  comments?: boolean;
  orderBy?: {
    field: SortField;
    direction: 'asc' | 'desc';
  };
  skip?: number;
  limit?: number;
}
export interface GetPostsCountOptions {
  published?: boolean;
  search?: string;
}

export async function getPosts(
  options?: GetPostsOptions
): Promise<PostwithComment[]> {
  const posts = await prisma.post.findMany({
    where: {
      published: options?.published,

      OR: options?.search
        ? [
            {
              title: {
                contains: options.search,
                mode: 'insensitive',
              },
            },
            {
              contentText: {
                contains: options.search,
                mode: 'insensitive',
              },
            },
          ]
        : undefined,
    },

    // skips the first 'skip' records (for pagination) e.g. skip: 10 will skip the first 10 records
    skip: options?.skip,
    // limits the number of records returned (for pagination) e.g. limit: 10 will return at most 10 records
    take: options?.limit,

    orderBy: options?.orderBy
      ? {
          [options.orderBy.field]: options.orderBy.direction,
        }
      : undefined,

    select: {
      id: true,
      title: true,
      content: options?.comments ? true : false,
      contentText: false,
      published: true,
      views: true,
      createdAt: true,
      tags: true,
      categoryId: true,
      comments: options?.comments ? true : false,
    },
  });

  return posts;
}

export async function getPostById(id: number): Promise<Post | null> {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
  });

  return post;
}

// for editing a post, we need to get the post data without the comments and contentText
export async function getSavePostData(id: number): Promise<SavePost | null> {
  const post = await prisma.post.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
      title: true,
      content: true,
      published: true,
      tags: true,
      categoryId: true,
      contentText: true,
    },
  });

  return post;
}

export async function createPost(options: SavePost): Promise<Post> {
  const post = await prisma.post.create({
    data: {
      title: options.title,
      content: options.content as InputJsonValue,
      published: options.published,
      tags: options.tags,
      categoryId: options.categoryId,
      contentText: options.contentText,
    },
  });

  return post;
}

export async function updatePost(
  id: number,
  options: SavePost
): Promise<Post | null> {
  const post = await prisma.post.update({
    where: {
      id: id,
    },
    data: {
      title: options.title,
      content: options.content as InputJsonValue,
      published: options.published,
      tags: options.tags,
      categoryId: options.categoryId,
      contentText: options.contentText,
    },
  });

  return post;
}

export async function getPostsCount(
  options: GetPostsCountOptions
): Promise<number> {
  const count = await prisma.post.count({
    where: {
      published: options?.published,

      OR: options?.search
        ? [
            {
              title: {
                contains: options.search,
                mode: 'insensitive',
              },
            },
            {
              contentText: {
                contains: options.search,
                mode: 'insensitive',
              },
            },
          ]
        : undefined,
    },
  });
  return count;
}

export async function updateView(ip: string, postId: number): Promise<void> {
  // check for existing view from the same IP for the same post within 30 min window
  const existingView = await prisma.postView.findFirst({
    where: {
      postId,
      ip: ip,
      createdAt: {
        gte: new Date(Date.now() - 1000 * 60 * 30), // 30 min window
      },
    },
  });

  // if no existing view, create a new view record and increment the post's view count
  if (!existingView) {
    await prisma.$transaction([
      prisma.postView.create({
        data: {
          postId,
          ip: String(ip),
        },
      }),

      prisma.post.update({
        where: { id: postId },
        data: {
          views: {
            increment: 1,
          },
        },
      }),
    ]);
  }
}

export async function deletePost(id: number): Promise<Post | null> {
  const post = await prisma.post.delete({
    where: {
      id: id,
    },
  });

  return post;
}

export async function getCategories(): Promise<{ id: number; name: string }[]> {
  const categories = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
  });

  return categories;
}
