import type { Theme } from './theme.storage';

export function applyTheme(theme: Theme) {
  const root = document.documentElement;

  const systemDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;

  const isDark = theme === 'dark' || (theme === 'system' && systemDark);

  root.classList.toggle('dark', isDark);
}