import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  description: string;
  videoUrl: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  reps: string;
  restSeconds: number;
  notes?: string;
  completed: boolean;
}

export interface Workout {
  id: string;
  title: string;
  description: string;
  dayOfWeek: number; // 0-6, 0 = Sunday
  exercises: WorkoutExercise[];
  estimatedDuration: number; // in minutes
  isCompleted: boolean;
  completedAt?: string;
}

interface WorkoutState {
  workouts: Workout[];
  currentWorkout: Workout | null;
  workoutHistory: Workout[];
  setWorkouts: (workouts: Workout[]) => void;
  startWorkout: (workoutId: string) => void;
  completeExercise: (exerciseId: string) => void;
  completeWorkout: () => void;
  resetCurrentWorkout: () => void;
  getWorkoutById: (id: string) => Workout | undefined;
  getTodayWorkout: () => Workout | undefined;
  getCompletedWorkoutsThisWeek: () => number;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      workouts: [],
      currentWorkout: null,
      workoutHistory: [],
      
      setWorkouts: (workouts) => set({ workouts }),
      
      startWorkout: (workoutId) => {
        const workout = get().workouts.find(w => w.id === workoutId);
        if (workout) {
          set({ 
            currentWorkout: {
              ...workout,
              exercises: workout.exercises.map(ex => ({ ...ex, completed: false }))
            }
          });
        }
      },
      
      completeExercise: (exerciseId) => {
        const current = get().currentWorkout;
        if (!current) return;
        
        set({
          currentWorkout: {
            ...current,
            exercises: current.exercises.map(ex =>
              ex.exerciseId === exerciseId ? { ...ex, completed: true } : ex
            )
          }
        });
      },
      
      completeWorkout: () => {
        const current = get().currentWorkout;
        if (!current) return;
        
        const completedWorkout = {
          ...current,
          isCompleted: true,
          completedAt: new Date().toISOString(),
        };
        
        set((state) => ({
          workouts: state.workouts.map(w =>
            w.id === current.id ? completedWorkout : w
          ),
          workoutHistory: [completedWorkout, ...state.workoutHistory],
          currentWorkout: null,
        }));
      },
      
      resetCurrentWorkout: () => set({ currentWorkout: null }),
      
      getWorkoutById: (id) => {
        return get().workouts.find(w => w.id === id);
      },
      
      getTodayWorkout: () => {
        const today = new Date().getDay();
        return get().workouts.find(w => w.dayOfWeek === today && !w.isCompleted);
      },
      
      getCompletedWorkoutsThisWeek: () => {
        const now = new Date();
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        
        return get().workoutHistory.filter(w => {
          if (!w.completedAt) return false;
          const completedDate = new Date(w.completedAt);
          return completedDate >= startOfWeek;
        }).length;
      },
    }),
    {
      name: 'workout-storage',
    }
  )
);
