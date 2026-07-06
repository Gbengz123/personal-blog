import { z } from 'zod';

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: z.object({
    id: z.number(),
    fullName: z.string(),
    role: z.literal('admin'),
  }),
});

export const LoginSchema = z.object({
  email: z.email('Please enter a valid email address.').trim(),

  password: z.string().min(1, 'Password is required.'),
});
