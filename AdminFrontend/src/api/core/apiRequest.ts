import type { ZodType } from 'zod';
import z, { flattenError } from 'zod';
import type {
  ApiValidationError,
  AppError,
  IssuesError,
  NetworkError,
  UnauthorizedError,
} from '../../types/errorTypes';
import { safeJson } from './safeJson';

interface ApiRequestOptions<Tschema extends ZodType> {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  schema: Tschema;
  body?: unknown;
  token?: string;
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
    const res = await fetch(`http://localhost:3000/api/admin/${url}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (res.status === 401) {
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
    console.error(error);
    if (!navigator.onLine) {
      throw {
        type: 'network',
        message: 'No internet connection. Check your network and try again.',
      } satisfies NetworkError;
    }

    throw {
      type: 'network',
      message: 'Server unavailable. Please try again later.',
    } satisfies NetworkError;
  }
}

export default apiRequest;
