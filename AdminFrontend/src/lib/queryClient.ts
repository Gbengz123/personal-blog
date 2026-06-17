import { QueryCache, MutationCache, QueryClient } from '@tanstack/react-query';
import handleError from '../utils/handleError';
import { appAlert } from './toast/appAlert';
import { toast } from 'sonner';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },

  queryCache: new QueryCache({
    onError: (error, query) => {
      console.group('[QUERY ERROR]');
      console.log('Key:', query.queryKey);
      console.log('Error:', error);
      console.groupEnd();

      handleError(error);
      appAlert.error(error.message);
    },
  }),

  mutationCache: new MutationCache({
    onError: (error, variables, context, mutation) => {
      console.group('[MUTATION ERROR]');
      console.log('Key:', mutation.options.mutationKey);
      console.log('Variables:', variables);
      console.log('Error:', error);
      console.groupEnd();

      handleError(error);
    },

    onMutate: () => toast.dismiss(),
  }),
});

export default queryClient;
