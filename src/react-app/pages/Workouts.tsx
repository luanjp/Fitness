import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Dumbbell, CheckCircle2, Play } from 'lucide-react';
import { useUserStore } from '../store/useUserStore';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { getWorkoutsForProfile } from '../data/workoutTemplates';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const Workouts: React.FC = () => {
  const navigate = useNavigate();
  const profile = useUserStore((state) => state.profile);
  const { workouts, setWorkouts, startWorkout } = useWorkoutStore();
  
  useEffect(() => {
    if (profile && workouts.length === 0) {
      const generatedWorkouts = getWorkoutsForProfile(
        profile.goal,
        profile.fitnessLevel,
        profile.weeklyFrequency
      );
      setWorkouts(generatedWorkouts);
    }
  }, [profile, workouts.length, setWorkouts]);
  
  const getDayName = (day: number) => {
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    return days[day];
  };
  
  const handleStartWorkout = (workoutId: string) => {
    startWorkout(workoutId);
    navigate(`/workout/${workoutId}`);
  };
  
  const sortedWorkouts = [...workouts].sort((a, b) => a.dayOfWeek - b.dayOfWeek);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 backdrop-blur-lg bg-white/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-emerald-600" />
              <h1 className="text-xl font-bold text-slate-800">Meus Treinos</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Weekly Overview */}
          <Card gradient>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">
                  Programação Semanal
                </h2>
                <p className="text-slate-600">
                  {workouts.length} treinos planejados para esta semana
                </p>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-3xl font-bold text-emerald-600">
                  {workouts.filter(w => w.isCompleted).length}
                </div>
                <div className="text-sm text-slate-600">Concluídos</div>
              </div>
            </div>
          </Card>
          
          {/* Workout List */}
          <div className="space-y-4">
            {sortedWorkouts.map((workout) => (
              <Card
                key={workout.id}
                hover={!workout.isCompleted}
                className={workout.isCompleted ? 'bg-emerald-50 border-2 border-emerald-200' : ''}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {workout.isCompleted && (
                        <div className="flex items-center justify-center w-8 h-8 bg-emerald-500 rounded-full">
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                      )}
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">
                          {workout.title}
                        </h3>
                        <p className="text-sm text-slate-600">{workout.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-3 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{getDayName(workout.dayOfWeek)}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-4 h-4" />
                        <span>{workout.exercises.length} exercícios</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>~{workout.estimatedDuration} min</span>
                      </div>
                    </div>
                    
                    {workout.isCompleted && workout.completedAt && (
                      <div className="mt-3 text-sm text-emerald-700 font-medium">
                        ✓ Concluído em {new Date(workout.completedAt).toLocaleDateString('pt-BR')}
                      </div>
                    )}
                  </div>
                  
                  {!workout.isCompleted && (
                    <Button
                      variant="primary"
                      onClick={() => handleStartWorkout(workout.id)}
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Iniciar
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
          
          {workouts.length === 0 && (
            <Card>
              <div className="text-center py-8">
                <Dumbbell className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-800 mb-2">
                  Nenhum treino encontrado
                </h3>
                <p className="text-slate-600 mb-4">
                  Complete seu perfil para receber treinos personalizados
                </p>
                <Button onClick={() => navigate('/onboarding')}>
                  Completar Perfil
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};
