import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  email: string;
  fullName: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Mock authentication - in production this would call the backend
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (email && password) {
          const mockUser = {
            id: 1,
            email,
            fullName: email.split('@')[0],
          };
          
          set({ user: mockUser, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      signup: async (email: string, password: string, fullName: string) => {
        // Mock signup - in production this would call the backend
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (email && password && fullName) {
          const mockUser = {
            id: 1,
            email,
            fullName,
          };
          
          set({ user: mockUser, isAuthenticated: true });
          return true;
        }
        return false;
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
