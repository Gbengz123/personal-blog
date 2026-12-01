import type { ZodType } from 'zod';
import z, { flattenError } from 'zod';
import type {
  ApiValidationError,
  AppError,
  IssuesError,
  NetworkError,
  UnknownError,
  UnauthorizedError,
} from '../error/error.types';
import { safeJson } from './safeJson';

const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error(
    "VITE_API_URL is missing. Check your environment configuration."
  );
}
interface ApiRequestOptions<Tschema extends ZodType> {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  schema: Tschema;
  body?: unknown;
  token?: string | null;
  logout?: () => void;
}

async function apiRequest<Tschema extends ZodType>({
  url,
  method,
  schema,
  body,
  token,
  logout,
}: ApiRequestOptions<Tschema>): Promise<z.infer<Tschema>> {
  try {
    const res = await fetch(`${API_URL}/api/${url}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 401 && token) {
      logout?.();
      throw {
        type: 'unauthorized',
        message: 'Your session has expired. Please sign in again.',
      } satisfies UnauthorizedError;
    }

    // For delete response
    if (res.status === 204) return undefined as z.infer<Tschema>;

    const data = await safeJson(res);

    if (!res.ok) {
      const error = data as AppError;
      throw error;
    }

    const parsedResponse = schema.safeParse(data);
    if (!parsedResponse.success) {
      // Check if its a zodArray, here we handle issues instead (check doc for more info)
      if ('issues' in parsedResponse.error) {
        throw {
          type: 'validation-issues',
          message: 'Invalid server response',
          issues: parsedResponse.error.issues,
        } satisfies IssuesError;
      }

      throw {
        type: 'api-validation',
        message: 'Invalid server response',
        errors: flattenError(parsedResponse.error),
      } satisfies ApiValidationError;
    }

    return parsedResponse.data;
  } catch (error) {
    // Re-throw application errors for handleError
    if (typeof error === 'object' && error !== null && 'type' in error) {
      throw error;
    }

    // Network failure (fetch never reached server)
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw {
        type: 'network',
        message: !navigator.onLine
          ? 'No internet connection. Check your network and try again.'
          : 'Server unavailable. Please try again later.',
      } satisfies NetworkError;
    }

    // UNKNOWN ERROR
    throw {
      type: 'unknown',
      message: 'Something unexpected went wrong. Please try again.',
      original: error,
    } satisfies UnknownError;
  }
}

export default apiRequest;
