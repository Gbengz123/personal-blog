import { z } from 'zod';
import hasText from '../utils/hasText.js';
import { InputJsonValue, JsonValue } from '@prisma/client/runtime/library';

export const SavePostSchema = z.object({
  id: z.number().optional(),
  title: z
    .string()
    .trim()
    .min(2, 'Title must be at least 2 characters')
    .max(200),

  content: z
    .object({
      type: z.literal('doc', 'Post content cannot be empty'),
      content: z.array(z.unknown()),
    })
    .refine((doc) => hasText(doc), { error: 'Post content cannot be empty' }),
  
  contentText: z.string().trim().min(1, 'Post content Text cannot be empty'),

  categoryId: z.number().min(1, 'Category is required').nullable(),

  tags: z.array(z.string()).default([]),

  published: z.boolean().default(false),
});

export type SavePost = Omit<z.infer<typeof SavePostSchema>, 'content'> & {content: JsonValue | InputJsonValue};
