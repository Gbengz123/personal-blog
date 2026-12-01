import { toast } from 'sonner';
import postToast from './PostToast';
import type { AppError } from '../../error/error.types';

// Intermidiary function that calls our mutation fuction and automatically toasts mutation status
export default function mutationToast<TVariables, TResult>(
  mutationFn: (vars: TVariables) => Promise<TResult>,
  messages: {
    loading: string;
    success: string;
    extractionFn?: (
      fieldErrors: Record<string, string[] | undefined>
    ) => string[]; // For extracting field error messages
    error?: string;
  }
) {
  return async (variables: TVariables) => {
    const id = postToast.loading(messages.loading);

    try {
      const result = await mutationFn(variables);

      // If mutation function does not throw
      toast.dismiss(id);
      postToast.success(messages.success);

      return result;
    } catch (err: unknown) {
      if (
        typeof err === 'object' &&
        err !== null &&
        'type' in err
      ) {
        const error = err as AppError;
        // handleApp Error toasting
        if (error.type === 'api-validation' && messages.extractionFn) {
          const fieldErrors = messages.extractionFn(error.errors.fieldErrors);
          toast.dismiss(id);
        
          // Toast each field error messages
          fieldErrors.forEach((err) => {
            postToast.error(err);
          });
        } else {
          // Toast error message
          toast.dismiss(id);
          postToast.error(messages.error ? messages.error : error.message);
        }
      } else {
        toast.dismiss(id);
        postToast.error('Something went wrong');
      }
      
      // Throw err for our onError state
      throw err;
    }
  };
}

