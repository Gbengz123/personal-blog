import prisma from '../db/db.js';
import { Comments } from '@prisma/client';
interface CreateCommentOptions {
  postId: number;
  content: string;
  guest_name?: string;
  userId?: number;
}

interface getCommentsByPostIdOptions {
  postId: number;
  order?: 'asc' | 'desc';
}
interface GetCommentsOptions {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'APPROVED' | 'PENDING';
  authorType?: 'guest' | 'registered';
}

export async function getComments({
  page = 1,
  limit = 7,
  search,
  status,
  authorType,
}: GetCommentsOptions) {
  const where: Record<string, unknown> = {};
  // Search comment content or guest name
  if (search) {
    where.OR = [
      {
        content: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        guest_name: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        user: {
          username: {
            contains: search,
            mode: 'insensitive',
          },
        },
      },
    ];
  }

  // Status filters
  if (status === 'APPROVED') {
    where.status = 'APPROVED';
  }

  if (status === 'PENDING') {
    where.status = 'PENDING';
  }

  // User type filters
  if (authorType === 'guest') {
    where.userId = null;
  }

  if (authorType === 'registered') {
    where.userId = {
      not: null,
    };
  }

  const [comments, total] = await Promise.all([
    prisma.comments.findMany({
      where,

      skip: (page - 1) * limit,
      take: limit,

      orderBy: {
        createdAt: 'desc',
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
          },
        },
        post: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    }),

    prisma.comments.count({
      where,
    }),
  ]);

  return {
    comments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
}

export async function getCommentsStats() {
  const [total, approved, pending, guest] = await Promise.all([
    prisma.comments.count(),

    prisma.comments.count({
      where: { status: 'APPROVED' },
    }),

    prisma.comments.count({
      where: { status: 'PENDING' },
    }),

    prisma.comments.count({
      where: { userId: null },
    }),
  ]);

  return {
    total,
    approved,
    pending,
    guest,
  };
}

export async function createComment({
  postId,
  content,
  guest_name,
  userId,
}: CreateCommentOptions) {
  // Ensure the post exists
  const post = await prisma.post.findUnique({
    where: { id: postId },
    select: { id: true },
  });

  if (!post) {
    throw {
      type: 'api',
      message: 'Post not found',
    };
  }

  const data = {
    content,
    post: {
      connect: { id: postId },
    },
  };

  if (userId) {
    Object.assign(data, {
      user: {
        connect: { id: userId },
      },
    });
  } else {
    Object.assign(data, {
      guest_name: guest_name!.trim(),
    });
  }

  return prisma.comments.create({
    data,
    select: {
      id: true,
      content: true,
      createdAt: true,
      status: true,
      guest_name: true,
      postId: true,
      user: {
        select: {
          id: true,
          username: true,
        },
      },
    },
  });
}

export async function getCommentsByPostId(options: getCommentsByPostIdOptions) {
  const comments = await prisma.comments.findMany({
    where: {
      postId: options.postId,
    },

    orderBy: {
      createdAt: options.order || 'desc',
    },
  });

  return comments;
}

export async function updateComment(commentId: number, content: string) {
  const comment = await prisma.comments.update({
    where: {
      id: commentId,
    },
    data: {
      content,
      status: 'PENDING',
    },
    select: {
      id: true,
      content: true,
    },
  });

  return comment;
}

export async function approveComment(
  commentId: number,
  status: Comments['status']
) {
  const comment = await prisma.comments.update({
    where: {
      id: commentId,
    },
    data: {
      status,
    },

    select: {
      status: true,
    },
  });

  return comment;
}

export async function deleteComment(commentId: number) {
  const comment = await prisma.comments.delete({
    where: {
      id: commentId,
    },
  });

  return comment;
}

export async function getstats() {
  const [commentCount, approvedCount, pendingCount, guestCount] =
    await Promise.all([
      prisma.comments.count(),
      prisma.comments.count({
        where: { status: 'APPROVED' },
      }),
      prisma.comments.count({ where: { status: 'PENDING' } }),
      prisma.comments.count({
        where: { userId: null },
      }),
    ]);

  return { commentCount, approvedCount, pendingCount, guestCount };
}
