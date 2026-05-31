import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import type { Theme } from '../utils/theme';
import AuthProvider from '../context/auth/AuthProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '../lib/queryClient';

export interface AppOutletContext {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

function App() {
  const { theme, setTheme } = useTheme();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Outlet context={{ theme, setTheme } as AppOutletContext} />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
