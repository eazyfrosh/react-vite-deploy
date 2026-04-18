import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser, User } from '@/lib/mockData';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string, pin: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* Check if user is already logged in (from localStorage) */
  useEffect(() => {
    const storedAuth = localStorage.getItem('novabank_auth');
    if (storedAuth) {
      setIsAuthenticated(true);
      setUser(mockUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, pin: string): Promise<boolean> => {
    setIsLoading(true);
    
    /* Simulate API call delay */
    await new Promise(resolve => setTimeout(resolve, 1500));

    /* Mock authentication - validate credentials */
    if (
      email === 'demo@novabank.com' &&
      password === 'Demo123!' &&
      pin === '1234'
    ) {
      setIsAuthenticated(true);
      setUser(mockUser);
      localStorage.setItem('novabank_auth', JSON.stringify(mockUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('novabank_auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
