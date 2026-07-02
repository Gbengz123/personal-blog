import apiRequest from '../../../shared/api/apiRequest';
import type {
  RegisterUser,
  RegisterResponse,
  LoginResponse,
  LoginCredentials,
} from '../../../shared/types/auth';
import {
  LoginResponseSchema,
  RegisterResponseSchema,
} from '../../../shared/schemas/auth.schema';

export async function registerUser(
  registerInfo: RegisterUser
): Promise<RegisterResponse> {
  return apiRequest({
    url: 'auth/register',
    method: 'POST',
    schema: RegisterResponseSchema,
    body: registerInfo,
  });
}

export async function loginUser(credentials: LoginCredentials): Promise<LoginResponse> {
  return apiRequest({
    url: 'auth/login',
    method: 'POST',
    schema: LoginResponseSchema,
    body: credentials,
  });
}
