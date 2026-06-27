import z from 'zod';
import type { HomeSchema } from '../schemas/home.schema';

export type HomeData = z.infer<typeof HomeSchema>;
