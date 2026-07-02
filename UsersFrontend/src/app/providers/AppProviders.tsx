import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '../../shared/lib/queryClient';
import AuthProvider from '../../shared/auth/AuthProvider';
import ThemeProvider from '../../shared/theme/ThemeProvider';
import { Toaster } from 'sonner';
import { Outlet } from 'react-router-dom';

function AppProviders() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Toaster id='banner' position='top-center' />
          <Toaster id='mutation' position='bottom-right'/>
          <Outlet />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default AppProviders;
