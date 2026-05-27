import { Outlet } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';
import type { Theme } from '../utils/theme';
import AuthProvider from '../context/auth/AuthProvider';

export interface AppOutletContext {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

function App() {
  const { theme, setTheme } = useTheme();
  return (
    <AuthProvider>
      <Outlet context={{ theme, setTheme } as AppOutletContext} />
    </AuthProvider>
  );
}

export default App;
