export type Theme = 'light' | 'dark' | 'system';

const THEME_KEY = 'theme';

export function getStoredTheme(): Theme {
  return (localStorage.getItem(THEME_KEY) as Theme) || 'system';
}

export function setStoredTheme(theme: Theme) {
  localStorage.setItem(THEME_KEY, theme);
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement;

  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const isDark = theme === 'dark' || (theme === 'system' && systemDark);

  root.classList.toggle('dark', isDark);
}
