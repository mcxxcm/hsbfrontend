'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
  organization: string;
  role: string;
  portal: string;
  contact?: string;
  publisher_default_name?: string;
  publisher_default_type?: string;
  avatar: string;
}

interface AuthData {
  token: string;
  user: User;
}

interface AuthContextType {
  auth: AuthData | null;
  user: User | null;
  isLoggedIn: boolean;
  isStudent: boolean;
  isPublisher: boolean;
  login: (data: AuthData) => void;
  updateUser: (user: Partial<User>) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  auth: null,
  user: null,
  isLoggedIn: false,
  isStudent: false,
  isPublisher: false,
  login: () => {},
  updateUser: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthData | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('campus_user');
    if (stored) {
      try {
        setAuth(JSON.parse(stored));
      } catch {
        localStorage.removeItem('campus_user');
      }
    }
  }, []);

  const login = (data: AuthData) => {
    localStorage.setItem('campus_user', JSON.stringify(data));
    setAuth(data);
  };

  const updateUser = (userPatch: Partial<User>) => {
    setAuth((current) => {
      if (!current) return current;
      const next = { ...current, user: { ...current.user, ...userPatch } };
      localStorage.setItem('campus_user', JSON.stringify(next));
      return next;
    });
  };

  const logout = () => {
    localStorage.removeItem('campus_user');
    setAuth(null);
  };

  const user = auth?.user ?? null;
  const isLoggedIn = !!auth;
  const isStudent = user?.portal === 'student';
  const isPublisher = user?.portal === 'publisher';

  return (
    <AuthContext.Provider value={{ auth, user, isLoggedIn, isStudent, isPublisher, login, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
