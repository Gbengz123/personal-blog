import apiRequest from '../core/apiRequest';
import { LoginResponseSchema } from '../../zodSchema/auth.schema';
import type { LoginResponse } from '../../types/authTypes';

export function loginRequest(data: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  return apiRequest({
    url: 'auth/login',
    method: 'POST',
    body: data,
    schema: LoginResponseSchema,
  });
}
