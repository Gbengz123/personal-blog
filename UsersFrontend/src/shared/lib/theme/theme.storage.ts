export type Theme = 'light' | 'dark' ;

const THEME_KEY = 'theme';

export function getStoredTheme(): Theme {
  const stored = (localStorage.getItem(THEME_KEY) as Theme | null);

  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  const systemDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;

  return systemDark ? 'dark' : 'light';
}

export function setStoredTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme);
}