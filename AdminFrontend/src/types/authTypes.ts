import z from 'zod';
import type { LoginResponseSchema } from '../zodSchema/auth.schema';

export type LoginResponse = z.infer<typeof LoginResponseSchema>;
