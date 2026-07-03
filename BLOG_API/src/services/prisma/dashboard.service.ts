import prisma from '../../db/db.js';
const now = new Date();

const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

export async function getDashboardData() {
  const [
    totalPosts,
    publishedPosts,
    draftPosts,
    totalComments,
    pendingReviewComments,
    recentPosts,
    postsThisMonth,
  ] = await Promise.all([
    prisma.post.count(),

    prisma.post.count({
      where: {
        published: true,
      },
    }),

    prisma.post.count({
      where: {
        published: false,
      },
    }),

    prisma.comments.count(),

    prisma.comments.count({
      where: {
        status: 'PENDING',
      },
    }),

    prisma.post.findMany({
      where: {
        published: true,
      },

      orderBy: {
        createdAt: 'desc',
      },

      take: 7,

      select: {
        id: true,
        title: true,
        published: true,
        createdAt: true,
        views: true,
      },
    }),

    prisma.post.count({
      where: {
        createdAt: {
          gte: startOfMonth,
          lt: startOfNextMonth,
        },
      },
    }),
  ]);

  return {
    stats: {
      totalPosts,
      publishedPosts,
      draftPosts,
      totalComments,
      pendingReviewComments,
      postsThisMonth,
    },

    recentPosts,
  };
}
