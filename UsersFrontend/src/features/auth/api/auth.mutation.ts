// auth.mutation.ts
import { createMutation } from '../../../shared/api/mutationFactory';
import { registerUser } from './auth.api';
import { useMutation } from '@tanstack/react-query';
import type { LoginCredentials, LoginResponse } from '../../../shared/types/auth';
import type { AppError } from '../../../shared/error/error.types';
import { loginUser } from './auth.api';

export const useRegisterMutation = createMutation({
  mutationFn: registerUser,

  messages: {
    loading: 'Creating your account...',
    success: 'Account created successfully!',
    extractionFn: (fieldErrors) => [
      ...(fieldErrors.username ?? []),
      ...(fieldErrors.email ?? []),
      ...(fieldErrors.password ?? []),
    ],
  },

  onSuccess: (user) => {
    console.log('Registered:', user);  
  },
});

export function useLoginMutation() {
  return useMutation<LoginResponse, AppError, LoginCredentials>({
    mutationFn: loginUser,
  });
}