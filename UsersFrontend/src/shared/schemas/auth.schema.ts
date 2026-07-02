import z from 'zod';
import { UserSchema } from './user.schema';

export const RegisterUserSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .max(30, 'Username cannot exceed 30 characters.'),

  email: z.email('Please enter a valid email address.').trim(),

  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.')
    .max(50, 'Password is too long.'),
});

export const LoginResponseSchema = z.object({
  user: UserSchema,
  token: z.string(),
});

export const RegisterResponseSchema = z.object({
  id: z.number().int(),
  username: z.string(),
  email: z.string(),
});

export const LoginSchema = z.object({
  email: z
    .email('Please enter a valid email address.')
    .trim(),

  password: z
    .string()
    .min(1, 'Password is required.'),
});