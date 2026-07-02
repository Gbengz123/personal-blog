import z from 'zod';

export const AdminUserSchema = z.object({
  id: z.number(),
  fullName: z.string(),
  role: z.literal('admin'),
});

export const RegularUserSchema = z.object({
  id: z.number(),
  username: z.string(),
  role: z.literal('user'),
});

export const UserSchema = z.discriminatedUnion('role', [
  AdminUserSchema,
  RegularUserSchema,
]);

