import { useState } from 'react';
import AuthContext from './AuthContext';
import {
  getStoredUser,
  getStoredToken,
  setAuthStorage,
  clearAuthStorage,
} from '../lib/storage/auth.storage';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/user';

function AuthProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(getStoredToken);
  const [user, setUser] = useState<User | null>(getStoredUser);

  // Login function that saves token and user to localStorage and updates state
  function login(token: string, user: User) {
    setAuthStorage(token, user);

    setToken(token);
    setUser(user);
    navigate('/');
  }

  // Logout function that clears token and user from localStorage and updates state
  function logout() {
    clearAuthStorage();

    setToken(null);
    setUser(null);
    navigate('/login');
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
