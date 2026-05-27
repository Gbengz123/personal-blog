import { useState } from 'react';
import type { User } from '../../types';
import { AuthContext } from './AuthContext';
import getStoredUser from '../../utils/getStoredUser';

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token')
  );

  const [user, setUser] = useState<User | null>(getStoredUser);

  // Login function that saves token and user to localStorage and updates state
  function login(token: string, user: User) {
    localStorage.setItem('token', token);

    localStorage.setItem('user', JSON.stringify(user));

    setToken(token);
    setUser(user);
  }

  // Logout function that clears token and user from localStorage and updates state
  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setToken(null);
    setUser(null);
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
