import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import type { Theme } from '../utils/theme';
import AuthProvider from '../context/auth/AuthProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '../lib/queryClient';
import { Toaster } from 'sonner';

export interface AppOutletContext {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

function App() {
  const { theme, setTheme } = useTheme();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Toaster id="banner" position="top-center" />
        <Outlet context={{ theme, setTheme } as AppOutletContext} />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
