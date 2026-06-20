import type { User } from '../types/userTypes';

function getStoredUser(): User | null {
  const storedUser = localStorage.getItem('user');

  if (!storedUser) return null;

  try {
    return JSON.parse(storedUser);
  } catch {
    return null;
  }
}

export default getStoredUser;
