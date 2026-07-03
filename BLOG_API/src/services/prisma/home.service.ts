import prisma from '../../db/db.js';

export async function getHome() {
  const [featured, categories] = await Promise.all([
    prisma.post.findFirst({
      where: {
        featured: true,
      },

      select: {
        id: true,
        contentText: true,
        createdAt: true,
        title: true,
        category: true,
        author: {
          select: { first_name: true, last_name: true, email: true },
        },
      },
    }),

    prisma.category.findMany(),
  ]);

  return { featured, categories };
}
