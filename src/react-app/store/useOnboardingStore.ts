import { create } from 'zustand';

export interface OnboardingData {
  goal: string;
  fitnessLevel: string;
  weeklyFrequency: number;
  trainingLocation: string;
  physicalRestrictions: string;
}

interface OnboardingState {
  data: Partial<OnboardingData>;
  currentStep: number;
  isCompleted: boolean;
  updateData: (data: Partial<OnboardingData>) => void;
  nextStep: () => void;
  previousStep: () => void;
  setStep: (step: number) => void;
  complete: () => void;
  reset: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  data: {},
  currentStep: 0,
  isCompleted: false,
  
  updateData: (newData) => 
    set((state) => ({ 
      data: { ...state.data, ...newData } 
    })),
  
  nextStep: () => 
    set((state) => ({ 
      currentStep: Math.min(state.currentStep + 1, 4) 
    })),
  
  previousStep: () => 
    set((state) => ({ 
      currentStep: Math.max(state.currentStep - 1, 0) 
    })),
  
  setStep: (step) => 
    set({ currentStep: step }),
  
  complete: () => 
    set({ isCompleted: true }),
  
  reset: () => 
    set({ data: {}, currentStep: 0, isCompleted: false }),
}));
