import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '../../shared/lib/queryClient';

function AppProviders({ children }) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

export default AppProviders;
