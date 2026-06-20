import z from 'zod';

export const PaginationSchema = z.object({
  page: z.number(),
  limit: z.number(),
  total: z.number(),
  pages: z.number(),
});

export const DeleteResponseSchema = z.object({
  message: z.string(),
});
