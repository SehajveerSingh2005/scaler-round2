"use client";
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  address?: string | null;
  phone?: string | null;
  isDefault?: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_BASE = 'http://localhost:5000/api';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDefaultUser = async () => {
    const res = await fetch(`${API_BASE}/auth/default-user`);
    if (!res.ok) throw new Error('Unable to fetch default user');
    return res.json() as Promise<User>;
  };

  const refreshUser = async () => {
    setIsLoading(true);
    try {
      const defaultUser = await fetchDefaultUser();
      setUser(defaultUser);
      localStorage.setItem('fk_user', JSON.stringify(defaultUser));
      localStorage.removeItem('fk_logged_out');
    } catch (error) {
      console.error('Failed to refresh user', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const loadUser = async () => {
      if (localStorage.getItem('fk_logged_out') === 'true') {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const savedUser = localStorage.getItem('fk_user');
      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser) as User;
          setUser(parsed);
          setIsLoading(false);
          return;
        } catch {
          localStorage.removeItem('fk_user');
        }
      }

      await refreshUser();
    };

    void loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const newUser = await res.json();
        setUser(newUser);
        localStorage.setItem('fk_user', JSON.stringify(newUser));
        localStorage.removeItem('fk_logged_out');
      }
    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      if (res.ok) {
        const newUser = await res.json();
        setUser(newUser);
        localStorage.setItem('fk_user', JSON.stringify(newUser));
        localStorage.removeItem('fk_logged_out');
      }
    } catch (error) {
      console.error("Registration failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fk_user');
    localStorage.setItem('fk_logged_out', 'true');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, refreshUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
