import React, { useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Dumbbell, Target, Calendar, TrendingUp, Sparkles, 
  LogOut, User, Crown, ListChecks, Library
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useUserStore } from '../store/useUserStore';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { getWorkoutsForProfile } from '../data/workoutTemplates';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressCircle } from '../components/ProgressCircle';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const profile = useUserStore((state) => state.profile);
  const { workouts, setWorkouts, getTodayWorkout, getCompletedWorkoutsThisWeek, startWorkout } = useWorkoutStore();
  
  // Initialize workouts on first load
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
  
  // Calculate performance score based on mock data
  const performanceScore = useMemo(() => {
    if (!profile) return 0;
    
    // Mock calculation - in production this would be based on actual workout data
    const baseScore = 65;
    const frequencyBonus = profile.weeklyFrequency * 5;
    const levelBonus = profile.fitnessLevel === 'advanced' ? 10 : 
                       profile.fitnessLevel === 'intermediate' ? 5 : 0;
    
    return Math.min(baseScore + frequencyBonus + levelBonus, 100);
  }, [profile]);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const getGoalLabel = (goal: string) => {
    const labels: Record<string, string> = {
      weight_loss: 'Emagrecimento',
      muscle_gain: 'Hipertrofia',
      health: 'Saúde e Bem-estar',
      performance: 'Performance Atlética',
    };
    return labels[goal] || goal;
  };
  
  const getPlanLabel = (plan: string) => {
    const labels: Record<string, string> = {
      base: 'Plano Base',
      pro: 'Plano Pro',
      elite: 'Plano Elite',
    };
    return labels[plan] || plan;
  };
  
  const coachMessage = useMemo(() => {
    if (!profile) return '';
    
    if (performanceScore >= 80) {
      return '🔥 Excelente trabalho! Você está arrasando nos treinos. Continue assim!';
    } else if (performanceScore >= 50) {
      return '💪 Você está no caminho certo! Mantenha a consistência para alcançar seus objetivos.';
    } else {
      return '⚡ Vamos começar forte! Seu primeiro treino está te esperando. Você consegue!';
    }
  }, [performanceScore, profile]);
  
  const todayWorkout = getTodayWorkout();
  const completedThisWeek = getCompletedWorkoutsThisWeek();
  
  const handleStartTodayWorkout = () => {
    if (todayWorkout) {
      startWorkout(todayWorkout.id);
      navigate(`/workout/${todayWorkout.id}`);
    }
  };
  
  const targetWorkouts = profile?.weeklyFrequency || 3;
  const weeklyGoals = [
    { id: 1, title: 'Completar treinos', current: completedThisWeek, target: targetWorkouts },
    { id: 2, title: 'Beber 2L de água/dia', current: 4, target: 7 },
    { id: 3, title: 'Dormir 8h por noite', current: 5, target: 7 },
  ];
  
  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Perfil não encontrado</p>
          <Button onClick={() => navigate('/onboarding')}>
            Completar Onboarding
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 backdrop-blur-lg bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800">FitFlow</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/profile')}>
                <User className="w-4 h-4 mr-2" />
                {user?.fullName}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Welcome Card */}
            <Card gradient className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-teal-600/10 rounded-full blur-3xl -z-0" />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">
                      Olá, {user?.fullName}! 👋
                    </h2>
                    <p className="text-slate-600">
                      Bem-vindo ao seu painel fitness
                    </p>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl text-white shadow-lg">
                    <Crown className="w-4 h-4" />
                    <span className="font-semibold text-sm">{getPlanLabel(profile.currentPlan)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-100 rounded-xl">
                      <Target className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Objetivo</p>
                      <p className="font-semibold text-slate-800">{getGoalLabel(profile.goal)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-teal-100 rounded-xl">
                      <Calendar className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600">Frequência</p>
                      <p className="font-semibold text-slate-800">{profile.weeklyFrequency}x por semana</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Coach Message */}
            <Card className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Mensagem do Coach IA</h3>
                  <p className="text-white/90">{coachMessage}</p>
                </div>
              </div>
            </Card>
            
            {/* Today's Workout */}
            <Card hover className="border-2 border-emerald-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-slate-800">Treino de Hoje</h3>
                <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium">
                  Hoje
                </div>
              </div>
              {todayWorkout ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-800 mb-2">{todayWorkout.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span>{todayWorkout.exercises.length} exercícios</span>
                      <span>•</span>
                      <span>~{todayWorkout.estimatedDuration} min</span>
                    </div>
                  </div>
                  <Button variant="primary" fullWidth onClick={handleStartTodayWorkout}>
                    Iniciar Treino
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-slate-600 mb-4">Nenhum treino agendado para hoje</p>
                  <Button variant="outline" onClick={() => navigate('/workouts')}>
                    Ver Todos os Treinos
                  </Button>
                </div>
              )}
            </Card>
            
            {/* Weekly Goals */}
            <Card>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Metas Semanais</h3>
              <div className="space-y-4">
                {weeklyGoals.map((goal) => (
                  <div key={goal.id}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-slate-700 font-medium">{goal.title}</span>
                      <span className="text-sm text-slate-600">
                        {goal.current}/{goal.target}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300"
                        style={{ width: `${(goal.current / goal.target) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          
          {/* Right Column */}
          <div className="space-y-6">
            {/* Performance Score */}
            <Card className="text-center">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Score de Performance</h3>
              <div className="flex justify-center mb-4">
                <ProgressCircle value={performanceScore} size={160} />
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Baseado em frequência, metas e consistência
              </p>
              <div className="flex items-center justify-center gap-2 text-emerald-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-medium">+5 pontos esta semana</span>
              </div>
            </Card>
            
            {/* Quick Stats */}
            <Card>
              <h3 className="text-lg font-bold text-slate-800 mb-4">Estatísticas Rápidas</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Treinos esta semana</span>
                  <span className="font-bold text-slate-800">{completedThisWeek}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Total de treinos</span>
                  <span className="font-bold text-slate-800">{workouts.filter(w => w.isCompleted).length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Sequência atual</span>
                  <span className="font-bold text-slate-800">3 dias 🔥</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Metas cumpridas</span>
                  <span className="font-bold text-slate-800">8/10</span>
                </div>
              </div>
            </Card>
            
            {/* Quick Links */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="flex-col h-auto py-4"
                onClick={() => navigate('/workouts')}
              >
                <ListChecks className="w-6 h-6 mb-2 text-emerald-600" />
                <span className="text-sm">Meus Treinos</span>
              </Button>
              <Button
                variant="outline"
                className="flex-col h-auto py-4"
                onClick={() => navigate('/exercises')}
              >
                <Library className="w-6 h-6 mb-2 text-teal-600" />
                <span className="text-sm">Exercícios</span>
              </Button>
            </div>
            
            {/* Upgrade CTA */}
            <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white">
              <div className="text-center">
                <Crown className="w-12 h-12 mx-auto mb-4 text-amber-400" />
                <h3 className="text-xl font-bold mb-2">Upgrade para Pro</h3>
                <p className="text-white/80 text-sm mb-4">
                  Desbloqueie acompanhamento premium e feedback personalizado
                </p>
                <Button variant="primary" fullWidth onClick={() => navigate('/plans')}>
                  Ver Planos
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};
