import { useMutation } from '@tanstack/react-query';
import type { LoginResponse, LoginCredentials } from '../../types/authTypes';
import type { AppError } from '../../types/errorTypes';
import { loginRequest } from './auth.api';

export function useLoginMutation() {
  return useMutation<LoginResponse, AppError, LoginCredentials>({
    mutationFn: loginRequest,
  });
}
