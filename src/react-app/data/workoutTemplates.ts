import { Workout } from '../store/useWorkoutStore';

interface WorkoutTemplate {
  goal: string;
  fitnessLevel: string;
  weeklyFrequency: number;
  workouts: Omit<Workout, 'isCompleted' | 'completedAt'>[];
}

export const workoutTemplates: WorkoutTemplate[] = [
  // Muscle Gain - Intermediate - 3x week
  {
    goal: 'muscle_gain',
    fitnessLevel: 'intermediate',
    weeklyFrequency: 3,
    workouts: [
      {
        id: 'workout-1',
        title: 'Treino A - Peito e Tríceps',
        description: 'Foco em desenvolvimento de peito e tríceps',
        dayOfWeek: 1, // Monday
        estimatedDuration: 45,
        exercises: [
          { exerciseId: 'bench-press', sets: 4, reps: '8-10', restSeconds: 90, completed: false },
          { exerciseId: 'incline-press', sets: 3, reps: '10-12', restSeconds: 75, completed: false },
          { exerciseId: 'dumbbell-fly', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
          { exerciseId: 'close-grip-bench', sets: 3, reps: '10-12', restSeconds: 75, completed: false },
          { exerciseId: 'tricep-pushdown', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
        ],
      },
      {
        id: 'workout-2',
        title: 'Treino B - Costas e Bíceps',
        description: 'Desenvolvimento de costas e bíceps',
        dayOfWeek: 3, // Wednesday
        estimatedDuration: 45,
        exercises: [
          { exerciseId: 'deadlift', sets: 4, reps: '6-8', restSeconds: 120, completed: false },
          { exerciseId: 'bent-over-row', sets: 4, reps: '8-10', restSeconds: 90, completed: false },
          { exerciseId: 'pullups', sets: 3, reps: 'Máximo', restSeconds: 90, completed: false },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', restSeconds: 75, completed: false },
          { exerciseId: 'barbell-curl', sets: 3, reps: '10-12', restSeconds: 60, completed: false },
          { exerciseId: 'hammer-curl', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
        ],
      },
      {
        id: 'workout-3',
        title: 'Treino C - Pernas e Ombros',
        description: 'Treino completo de pernas e ombros',
        dayOfWeek: 5, // Friday
        estimatedDuration: 50,
        exercises: [
          { exerciseId: 'squat', sets: 4, reps: '8-10', restSeconds: 120, completed: false },
          { exerciseId: 'leg-press', sets: 3, reps: '10-12', restSeconds: 90, completed: false },
          { exerciseId: 'lunges', sets: 3, reps: '12/perna', restSeconds: 75, completed: false },
          { exerciseId: 'leg-curl', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
          { exerciseId: 'overhead-press', sets: 4, reps: '8-10', restSeconds: 90, completed: false },
          { exerciseId: 'lateral-raise', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
        ],
      },
    ],
  },
  
  // Weight Loss - Beginner - 3x week
  {
    goal: 'weight_loss',
    fitnessLevel: 'beginner',
    weeklyFrequency: 3,
    workouts: [
      {
        id: 'workout-4',
        title: 'Treino A - Corpo Inteiro',
        description: 'Treino funcional para queima de calorias',
        dayOfWeek: 1,
        estimatedDuration: 40,
        exercises: [
          { exerciseId: 'squat', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
          { exerciseId: 'pushups', sets: 3, reps: '10-15', restSeconds: 60, completed: false },
          { exerciseId: 'bent-over-row', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
          { exerciseId: 'lunges', sets: 3, reps: '10/perna', restSeconds: 60, completed: false },
          { exerciseId: 'plank', sets: 3, reps: '30-45s', restSeconds: 45, completed: false },
        ],
      },
      {
        id: 'workout-5',
        title: 'Treino B - Circuito Cardio',
        description: 'Alta intensidade para queima de gordura',
        dayOfWeek: 3,
        estimatedDuration: 35,
        exercises: [
          { exerciseId: 'leg-press', sets: 3, reps: '15-20', restSeconds: 45, completed: false },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '12-15', restSeconds: 45, completed: false },
          { exerciseId: 'overhead-press', sets: 3, reps: '12-15', restSeconds: 45, completed: false },
          { exerciseId: 'crunches', sets: 3, reps: '15-20', restSeconds: 30, completed: false },
          { exerciseId: 'plank', sets: 3, reps: '30-60s', restSeconds: 45, completed: false },
        ],
      },
      {
        id: 'workout-6',
        title: 'Treino C - Força e Resistência',
        description: 'Combinação de força e condicionamento',
        dayOfWeek: 5,
        estimatedDuration: 40,
        exercises: [
          { exerciseId: 'deadlift', sets: 3, reps: '10-12', restSeconds: 90, completed: false },
          { exerciseId: 'bench-press', sets: 3, reps: '10-12', restSeconds: 75, completed: false },
          { exerciseId: 'pullups', sets: 3, reps: 'Máximo', restSeconds: 75, completed: false },
          { exerciseId: 'lateral-raise', sets: 3, reps: '15-20', restSeconds: 45, completed: false },
          { exerciseId: 'crunches', sets: 3, reps: '20-25', restSeconds: 30, completed: false },
        ],
      },
    ],
  },
  
  // Health - Beginner - 2x week
  {
    goal: 'health',
    fitnessLevel: 'beginner',
    weeklyFrequency: 2,
    workouts: [
      {
        id: 'workout-7',
        title: 'Treino A - Mobilidade e Força',
        description: 'Treino focado em saúde geral',
        dayOfWeek: 2,
        estimatedDuration: 35,
        exercises: [
          { exerciseId: 'squat', sets: 3, reps: '10-12', restSeconds: 60, completed: false },
          { exerciseId: 'pushups', sets: 3, reps: '8-12', restSeconds: 60, completed: false },
          { exerciseId: 'lat-pulldown', sets: 3, reps: '10-12', restSeconds: 60, completed: false },
          { exerciseId: 'plank', sets: 3, reps: '30-45s', restSeconds: 45, completed: false },
        ],
      },
      {
        id: 'workout-8',
        title: 'Treino B - Condicionamento',
        description: 'Saúde cardiovascular e muscular',
        dayOfWeek: 5,
        estimatedDuration: 35,
        exercises: [
          { exerciseId: 'leg-press', sets: 3, reps: '12-15', restSeconds: 60, completed: false },
          { exerciseId: 'bent-over-row', sets: 3, reps: '10-12', restSeconds: 60, completed: false },
          { exerciseId: 'overhead-press', sets: 3, reps: '10-12', restSeconds: 60, completed: false },
          { exerciseId: 'crunches', sets: 3, reps: '15-20', restSeconds: 45, completed: false },
        ],
      },
    ],
  },
];

export const getWorkoutsForProfile = (
  goal: string,
  fitnessLevel: string,
  weeklyFrequency: number
): Workout[] => {
  // Find exact match
  let template = workoutTemplates.find(
    t => t.goal === goal && 
         t.fitnessLevel === fitnessLevel && 
         t.weeklyFrequency === weeklyFrequency
  );
  
  // Fallback to same goal and level
  if (!template) {
    template = workoutTemplates.find(
      t => t.goal === goal && t.fitnessLevel === fitnessLevel
    );
  }
  
  // Fallback to same goal
  if (!template) {
    template = workoutTemplates.find(t => t.goal === goal);
  }
  
  // Ultimate fallback
  if (!template) {
    template = workoutTemplates[0];
  }
  
  return template.workouts.map(w => ({
    ...w,
    isCompleted: false,
  }));
};
