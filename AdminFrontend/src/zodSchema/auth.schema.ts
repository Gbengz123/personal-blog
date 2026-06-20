import { z } from 'zod';

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.number(),
    fullName: z.string(),
    role: z.literal('admin'),
  }),
});
