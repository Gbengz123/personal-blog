import z from 'zod';
import { PostSummarySchema, CategorySchema } from '../../../shared/schemas/post.schema';

export const HomeSchema = z.object({
  featured: PostSummarySchema,
  categories: z.array(CategorySchema),
});
