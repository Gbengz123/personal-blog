import type z from 'zod';
import type {
  RegisterUserSchema,
  RegisterResponseSchema,
  LoginResponseSchema,
} from '../schemas/auth.schema';

export type LoginCredentials = { email: string; password: string };
export type RegisterUser = z.infer<typeof RegisterUserSchema>;
export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
