import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserProfile {
  goal: string;
  fitnessLevel: string;
  weeklyFrequency: number;
  trainingLocation: string;
  physicalRestrictions: string;
  currentPlan: 'base' | 'pro' | 'elite';
  score: number;
}

interface UserState {
  profile: UserProfile | null;
  setProfile: (profile: UserProfile) => void;
  updateScore: (score: number) => void;
  updatePlan: (plan: 'base' | 'pro' | 'elite') => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: null,
      
      setProfile: (profile) => 
        set({ profile }),
      
      updateScore: (score) => 
        set((state) => ({
          profile: state.profile ? { ...state.profile, score } : null
        })),
      
      updatePlan: (plan) => 
        set((state) => ({
          profile: state.profile ? { ...state.profile, currentPlan: plan } : null
        })),
    }),
    {
      name: 'user-storage',
    }
  )
);
