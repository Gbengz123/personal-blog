import { useEffect, useState } from 'react';
import { applyTheme, getStoredTheme, setStoredTheme } from '../utils/theme';

export type Theme = 'light' | 'dark' | 'system';

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    return getStoredTheme();
  });

  useEffect(() => {
    applyTheme(theme);
    setStoredTheme(theme);
  }, [theme]);

  function setTheme(newTheme: Theme) {
    setThemeState(newTheme);
  }

  return {
    theme,
    setTheme,
  };
}
