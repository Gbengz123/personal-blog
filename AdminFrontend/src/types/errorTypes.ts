import type { $ZodIssue } from 'zod/v4/core';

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
  fieldErrors: Record<string, string[] | undefined>;
};

// General Api errors e.g 404
export type ApiError = BaseError<'api'> & {
  error?: unknown;
};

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

// For network errors where we are not able to connect to server
export interface NetworkError {
  type: 'network';
  message: string;
}

export interface UnauthorizedError {
  type: 'unauthorized';
  message: string;
}

export type UnknownError = BaseError<'unknown'> & {
  original?: unknown;
};

export type AppError =
  | ApiError
  | ApiValidationError
  | ApiAuthenticationError
  | ClientValidationError
  | IssuesError
  | NetworkError
  | UnauthorizedError
  | UnknownError;
