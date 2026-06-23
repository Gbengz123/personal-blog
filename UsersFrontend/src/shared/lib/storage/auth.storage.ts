import type { User } from "../../types/user";

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

/**
 * Get stored auth token
 */
export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Get stored user safely
 */
export function getStoredUser(): User | null {
  const storedUser = localStorage.getItem(USER_KEY);

  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser) as User;
  } catch {
    return null;
  }
}

/**
 * Save auth data
 */
export function setAuthStorage(token: string, user: User): void {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Clear auth data
 */
export function clearAuthStorage(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

/**
 * Optional helper: get everything at once
 */
export function getStoredAuth(): {
  token: string | null;
  user: User | null;
} {
  return {
    token: getStoredToken(),
    user: getStoredUser(),
  };
}