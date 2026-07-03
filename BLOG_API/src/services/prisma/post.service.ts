import prisma from '../../db/db.js';
import { Post } from '@prisma/client';
import { SavePost } from '../../types/post.types.js';
import { InputJsonValue } from '@prisma/client/runtime/library';
import type { Prisma } from '@prisma/client';

export const allowedSortFields = ['createdAt', 'title', 'id'] as const;
export type SortField = (typeof allowedSortFields)[number];
export interface GetPostsOptions {
  published?: boolean;
  search?: string;
  summary?: boolean;
  orderBy: {
    field?: SortField;
    direction?: 'asc' | 'desc';
  };
  categorySlug?: string;
  page?: number;
  limit?: number;
  pagination?: boolean;
  commentCount?: boolean;
}
export interface GetPostsCountOptions {
  published?: boolean;
  search?: string;
}

interface getPostCommentsOptions {
  postId: number;
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  userId?: number | null;
  guestCommentId?: number | null;
}

export async function getPosts({
  published,
  search,
  summary,
  orderBy,
  categorySlug,
  pagination,
  commentCount,
  page = 1,
  limit = 10,
}: GetPostsOptions) {
  const where: Record<string, unknown> = {
    published,

    category: {
      slug: categorySlug,
    },

    OR: search
      ? [
          {
            title: {
              contains: search,
              mode: 'insensitive',
            },
          },
          {
            contentText: {
              contains: search,
              mode: 'insensitive',
            },
          },
        ]
      : undefined,
  };

  const posts = await prisma.post.findMany({
    where,

    // skips the first 'skip' records (for pagination) e.g. skip: 10 will skip the first 10 records
    skip: (page - 1) * limit,
    // limits the number of records returned (for pagination) e.g. limit: 10 will return at most 10 records
    take: limit,

    orderBy: {
      [orderBy.field ?? 'createdAt']: orderBy.direction ?? 'desc',
    },

    select: {
      id: true,
      title: true,
      content: summary ? false : true,
      contentText: true,
      published: true,
      views: true,
      createdAt: true,
      tags: true,
      category: true,
      comments: summary ? false : true,
      featured: true,
      author: {
        select: { id: true, first_name: true, last_name: true, email: true },
      },
      _count: commentCount
        ? {
            select: {
              comments: true,
            },
          }
        : false,
    },
  });

  // Format comment count into commentCount property
  const formattedPosts = commentCount
    ? posts.map(({ _count, ...post }) => ({
        ...post,
        commentsCount: _count.comments,
      }))
    : posts;

  if (pagination) {
    const total = await prisma.post.count({ where });

    return {
      posts: formattedPosts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  return formattedPosts;
}

export async function getPostById(id: number) {
  const post = await prisma.post.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      title: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      tags: true,
      content: true,
      contentText: true,
      views: true,
      createdAt: true,
      featured: true,

      author: {
        select: {
          id: true,
          first_name: true,
          last_name: true,
          email: true,
        },
      },

      _count: {
        select: {
          comments: { where: { status: 'APPROVED' } },
        },
      },
    },
  });

  if (!post) {
    return null;
  }

  const { _count, ...rest } = post;

  // Format comment count into commentCount property
  const formattedPost = {
    ...rest,
    commentsCount: _count.comments,
  };

  return formattedPost;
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
      featured: true,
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

export async function updatePost(id: number, options: SavePost): Promise<Post> {
  return prisma.$transaction(async (tx) => {
    if (options.featured) {
      await tx.post.updateMany({
        where: { featured: true },
        data: { featured: false },
      });
    }

    return tx.post.update({
      where: { id },
      data: {
        title: options.title,
        content: options.content as InputJsonValue,
        published: options.published,
        tags: options.tags,
        categoryId: options.categoryId,
        contentText: options.contentText,
        featured: options.featured,
      },
    });
  });
}

export async function getPostComments({
  postId,
  order,
  page = 1,
  limit = 8,
  userId = null,
  guestCommentId = null,
}: getPostCommentsOptions) {
  const commentSelect = {
    id: true,
    guest_name: true,
    user: { select: { id: true, username: true } },
    content: true,
    postId: true,
    createdAt: true,
    status: true,
  } satisfies Prisma.CommentsSelect;

  const where = {
    postId,
    status: 'APPROVED',
  } satisfies Prisma.CommentsWhereInput;

  const [comments, totalCount, userComment] = await Promise.all([
    prisma.comments.findMany({
      where,
      select: commentSelect,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: {
        createdAt: order || 'desc',
      },
    }),

    prisma.comments.count({
      where,
    }),

    // The comment owner should see their own comment even if it's
    // pending/rejected, and regardless of what page they're on.
    userId
      ? prisma.comments.findFirst({
          where: { postId, user: { id: userId } },
          select: commentSelect,
        })
      : guestCommentId
        ? prisma.comments.findUnique({
            where: { id: guestCommentId },
            select: commentSelect,
          })
        : null,
  ]);

  return {
    comments,
    userComment,
    pagination: {
      page,
      limit,
      pages: Math.max(1, Math.ceil(totalCount / limit)),
      total: totalCount,
    },
  };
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

// If you want to set featured post separately e.g with a button
export async function setFeaturedPost(postId: number) {
  return prisma.$transaction(async (tx) => {
    await tx.post.updateMany({
      where: { featured: true },
      data: { featured: false },
    });

    return tx.post.update({
      where: { id: postId },
      data: { featured: true },
    });
  });
}
