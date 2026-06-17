import type { JSONContent } from '@tiptap/react';
import { z } from 'zod';
import {
  BasePostSchema,
  CategoriesSchema,
  PostSummarySchema,
  PostWithCountSchema,
  SavePostSchema,
} from './zodSchema/post.schema';
import type {
  DashboardDataSchema,
  StatsSchema,
} from './zodSchema/dashboard.schema';
import type { $ZodIssue } from 'zod/v4/core';

// Shared types between componenets and context
export type Admin = {
  id: number;
  fullName: string;
  role: 'admin';
};

type UserBase = {
  id: number;
  username: string;
  role: 'user';
};

export type User = Admin | UserBase;

export type Stats = z.infer<typeof StatsSchema>;

export type PostSummary = z.infer<typeof PostSummarySchema>;

export type DashboardData = z.infer<typeof DashboardDataSchema>;

export type PostsQuery = {
  published?: boolean | undefined;
  search?: string;
  page?: number;
  limit?: number;
};

export type Post = Omit<z.infer<typeof BasePostSchema>, 'content'> & {
  content: JSONContent;
};

export type SavePost = Omit<z.infer<typeof SavePostSchema>, 'content'> & {
  content: JSONContent;
};

export type PostWithCount = z.infer<typeof PostWithCountSchema>;

export type Categories = z.infer<typeof CategoriesSchema>;

//Errors
export const ERROR_TYPES = [
  'validation-issues',
  'api',
  'api-authentication',
  'api-validation',
  'client-validation',
  'unknown',
] as const;

export type ErrorType = (typeof ERROR_TYPES)[number];

export type BaseError<T extends ErrorType> = {
  type: T;
  message: string;
};

// For Array validation
export type IssuesError = BaseError<'validation-issues'> & {
  issues: $ZodIssue[];
};

type FlattenErrorResult = {
  formErrors: string[];
  fieldErrors: Record<string, string[]>;
};

// General Api errors e.g 404
export type ApiError = BaseError<'api'>;

export type ApiAuthenticationError = BaseError<'api-authentication'>;

// For Object validation from server
export type ApiValidationError = BaseError<'api-validation'> & {
  errors: FlattenErrorResult;
};

// For Object validation on client side (frontend) e.g forms we just exclude formErrors
// because typescript helps us guard
export type ClientValidationError = BaseError<'client-validation'> & {
  fieldErrors: Record<string, string[]>;
};

export type UnknownError = BaseError<'unknown'>;

export type AppError =
  | ApiError
  | ApiValidationError
  | ApiAuthenticationError
  | ClientValidationError
  | IssuesError
  | UnknownError;
