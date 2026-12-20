import { create } from 'zustand';
import type { User } from '@/lib/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (token: string, user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mahir_token', token);
      localStorage.setItem('mahir_user', JSON.stringify(user));
    }
    set({ token, user, isAuthenticated: true });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mahir_token');
      localStorage.removeItem('mahir_user');
    }
    set({ token: null, user: null, isAuthenticated: false });
  },

  setUser: (user: User) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('mahir_user', JSON.stringify(user));
    }
    set({ user });
  },

  initialize: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('mahir_token');
      const userStr = localStorage.getItem('mahir_user');
      if (token && userStr) {
        try {
          const user = JSON.parse(userStr) as User;
          set({ token, user, isAuthenticated: true });
        } catch {
          localStorage.removeItem('mahir_token');
          localStorage.removeItem('mahir_user');
        }
      }
    }
  },
}));
