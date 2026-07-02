import z from 'zod';
import { LoginSchema, RegisterUserSchema } from '../zodSchemas/auth.schema.js';

export type Role = 'admin' | 'user';

export type RegisterUser = z.infer<typeof RegisterUserSchema>;
export type Login = z.infer<typeof LoginSchema>