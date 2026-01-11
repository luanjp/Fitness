import { Exercise } from '../store/useWorkoutStore';

export const exerciseLibrary: Exercise[] = [
  // Chest
  {
    id: 'bench-press',
    name: 'Supino Reto',
    muscleGroup: 'Peito',
    description: 'Exercício fundamental para desenvolvimento do peitoral. Deite em um banco, abaixe a barra até o peito e empurre para cima.',
    videoUrl: 'https://www.youtube.com/watch?v=rT7DgCr-3pg',
    difficulty: 'intermediate',
    equipment: ['Barra', 'Banco'],
  },
  {
    id: 'incline-press',
    name: 'Supino Inclinado',
    muscleGroup: 'Peito',
    description: 'Foca na parte superior do peitoral. Banco inclinado 30-45 graus.',
    videoUrl: 'https://www.youtube.com/watch?v=SrqOu55lrYU',
    difficulty: 'intermediate',
    equipment: ['Barra', 'Banco Inclinado'],
  },
  {
    id: 'pushups',
    name: 'Flexões',
    muscleGroup: 'Peito',
    description: 'Exercício com peso corporal para peito, ombros e tríceps.',
    videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
    difficulty: 'beginner',
    equipment: ['Peso Corporal'],
  },
  {
    id: 'dumbbell-fly',
    name: 'Crucifixo com Halteres',
    muscleGroup: 'Peito',
    description: 'Isolamento do peitoral. Abra os braços em arco e retorne.',
    videoUrl: 'https://www.youtube.com/watch?v=eozdVDA78K0',
    difficulty: 'intermediate',
    equipment: ['Halteres', 'Banco'],
  },
  
  // Back
  {
    id: 'deadlift',
    name: 'Levantamento Terra',
    muscleGroup: 'Costas',
    description: 'Exercício composto fundamental. Trabalha toda a cadeia posterior.',
    videoUrl: 'https://www.youtube.com/watch?v=ytGaGIn3SjE',
    difficulty: 'advanced',
    equipment: ['Barra'],
  },
  {
    id: 'pullups',
    name: 'Barra Fixa',
    muscleGroup: 'Costas',
    description: 'Exercício com peso corporal para desenvolvimento das costas.',
    videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g',
    difficulty: 'intermediate',
    equipment: ['Barra Fixa'],
  },
  {
    id: 'bent-over-row',
    name: 'Remada Curvada',
    muscleGroup: 'Costas',
    description: 'Fundamental para espessura das costas. Incline o tronco e puxe a barra.',
    videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ',
    difficulty: 'intermediate',
    equipment: ['Barra'],
  },
  {
    id: 'lat-pulldown',
    name: 'Puxada na Polia',
    muscleGroup: 'Costas',
    description: 'Desenvolvimento da largura das costas.',
    videoUrl: 'https://www.youtube.com/watch?v=CAwf7n6Luuc',
    difficulty: 'beginner',
    equipment: ['Polia'],
  },
  
  // Legs
  {
    id: 'squat',
    name: 'Agachamento',
    muscleGroup: 'Pernas',
    description: 'Rei dos exercícios para pernas. Trabalha quadríceps, glúteos e posterior.',
    videoUrl: 'https://www.youtube.com/watch?v=ultWZbUMPL8',
    difficulty: 'intermediate',
    equipment: ['Barra'],
  },
  {
    id: 'leg-press',
    name: 'Leg Press',
    muscleGroup: 'Pernas',
    description: 'Desenvolvimento de quadríceps e glúteos em máquina.',
    videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ',
    difficulty: 'beginner',
    equipment: ['Leg Press'],
  },
  {
    id: 'lunges',
    name: 'Afundo',
    muscleGroup: 'Pernas',
    description: 'Exercício unilateral para pernas e glúteos.',
    videoUrl: 'https://www.youtube.com/watch?v=QOVaHwm-Q6U',
    difficulty: 'intermediate',
    equipment: ['Halteres'],
  },
  {
    id: 'leg-curl',
    name: 'Mesa Flexora',
    muscleGroup: 'Pernas',
    description: 'Isolamento dos isquiotibiais.',
    videoUrl: 'https://www.youtube.com/watch?v=ELOCsoDSmrg',
    difficulty: 'beginner',
    equipment: ['Máquina'],
  },
  
  // Shoulders
  {
    id: 'overhead-press',
    name: 'Desenvolvimento',
    muscleGroup: 'Ombros',
    description: 'Exercício fundamental para ombros. Empurre a barra acima da cabeça.',
    videoUrl: 'https://www.youtube.com/watch?v=QAQ64hK4Xxs',
    difficulty: 'intermediate',
    equipment: ['Barra'],
  },
  {
    id: 'lateral-raise',
    name: 'Elevação Lateral',
    muscleGroup: 'Ombros',
    description: 'Isolamento do deltoide lateral.',
    videoUrl: 'https://www.youtube.com/watch?v=3VcKaXpzqRo',
    difficulty: 'beginner',
    equipment: ['Halteres'],
  },
  {
    id: 'front-raise',
    name: 'Elevação Frontal',
    muscleGroup: 'Ombros',
    description: 'Trabalha a parte frontal dos ombros.',
    videoUrl: 'https://www.youtube.com/watch?v=qYZJGLBv2k0',
    difficulty: 'beginner',
    equipment: ['Halteres'],
  },
  
  // Arms - Biceps
  {
    id: 'barbell-curl',
    name: 'Rosca Direta',
    muscleGroup: 'Bíceps',
    description: 'Exercício clássico para bíceps.',
    videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
    difficulty: 'beginner',
    equipment: ['Barra'],
  },
  {
    id: 'hammer-curl',
    name: 'Rosca Martelo',
    muscleGroup: 'Bíceps',
    description: 'Trabalha bíceps e antebraços.',
    videoUrl: 'https://www.youtube.com/watch?v=zC3nLlEvin4',
    difficulty: 'beginner',
    equipment: ['Halteres'],
  },
  
  // Arms - Triceps
  {
    id: 'close-grip-bench',
    name: 'Supino Fechado',
    muscleGroup: 'Tríceps',
    description: 'Exercício composto para tríceps.',
    videoUrl: 'https://www.youtube.com/watch?v=nEF0bv2FW94',
    difficulty: 'intermediate',
    equipment: ['Barra', 'Banco'],
  },
  {
    id: 'tricep-pushdown',
    name: 'Tríceps Polia',
    muscleGroup: 'Tríceps',
    description: 'Isolamento de tríceps na polia.',
    videoUrl: 'https://www.youtube.com/watch?v=2-LAMcpzODU',
    difficulty: 'beginner',
    equipment: ['Polia'],
  },
  {
    id: 'dips',
    name: 'Paralelas',
    muscleGroup: 'Tríceps',
    description: 'Exercício com peso corporal para tríceps e peito.',
    videoUrl: 'https://www.youtube.com/watch?v=2z8JmcrW-As',
    difficulty: 'intermediate',
    equipment: ['Paralelas'],
  },
  
  // Core
  {
    id: 'plank',
    name: 'Prancha',
    muscleGroup: 'Core',
    description: 'Exercício isométrico para fortalecimento do core.',
    videoUrl: 'https://www.youtube.com/watch?v=ASdvN_XEl_c',
    difficulty: 'beginner',
    equipment: ['Peso Corporal'],
  },
  {
    id: 'crunches',
    name: 'Abdominal',
    muscleGroup: 'Core',
    description: 'Exercício básico para reto abdominal.',
    videoUrl: 'https://www.youtube.com/watch?v=Xyd_fa5zoEU',
    difficulty: 'beginner',
    equipment: ['Peso Corporal'],
  },
];

export const getExerciseById = (id: string): Exercise | undefined => {
  return exerciseLibrary.find(ex => ex.id === id);
};

export const getExercisesByMuscleGroup = (muscleGroup: string): Exercise[] => {
  return exerciseLibrary.filter(ex => ex.muscleGroup === muscleGroup);
};
