import { useMutation } from '@tanstack/react-query';
import type { QueryKey } from '@tanstack/react-query';
import queryClient from '../lib/queryClient';
import mutationToast from '../lib/toasts/mutationToast';

type MutationConfig<TData, TVariables, TError> = {
  mutationFn: (vars: TVariables) => Promise<TData>;
  onSuccess?: (data: TData) => void;
  onError?: (error: TError) => void;
  messages?: {
    loading: string;
    success: string;
    extractionFn?: (
      fieldErrors: Record<string, string[] | undefined>
    ) => string[]; // For extracting field error messages
    error?: string;
  };
  invalidateQueries?: QueryKey[];
};

export function createMutation<TData, TVariables, TError>(
  config: MutationConfig<TData, TVariables, TError>
) {
  return function useCustomMutation() {
    return useMutation({
      // Toast mutation status messages if passed in
      mutationFn: config.messages
        ? mutationToast(config.mutationFn, config.messages)
        : config.mutationFn,

      onSuccess: (data) => {
        // run user callback
        config.onSuccess?.(data);

        console.log(queryClient.getQueryCache().getAll());
        // invalidate queries
        if (config.invalidateQueries) {
          config.invalidateQueries.forEach((queryKey) => {
            queryClient.invalidateQueries({
              queryKey,
            });
          });
        }

        console.log(
          queryClient.getQueryState(['post', '50'])
        );
      },

      onError: config.onError,
    });
  };
}
