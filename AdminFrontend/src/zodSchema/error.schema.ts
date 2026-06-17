import { z } from 'zod';

export const FlattenedErrorSchema = z.object({
  formErrors: z.array(z.string()),
  fieldErrors: z.record(z.string(), z.array(z.string())),
});

// For array errors
export const IssueSchema = z.object({
  code: z.string(),
  path: z.array(z.union([z.string(), z.number()])),
  message: z.string(),
});

export const IssuesErrorSchema = z.object({
  message: z.string(),
  issues: z.array(IssueSchema),
});

export const ApiErrorSchema = z.object({
  message: z.string(),
  errors: FlattenedErrorSchema.optional(),
  issues: IssuesErrorSchema.optional(), // For array responses e.g Categories
});

// validation error schema on the
export const ValidationErrorSchema = z.object({
  message: z.string(),
  fieldErrors: z.record(z.string(), z.array(z.string())),
});
