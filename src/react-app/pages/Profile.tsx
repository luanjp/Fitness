import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Target, Calendar, MapPin, Crown } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useUserStore } from '../store/useUserStore';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const profile = useUserStore((state) => state.profile);
  
  const getGoalLabel = (goal: string) => {
    const labels: Record<string, string> = {
      weight_loss: 'Emagrecimento',
      muscle_gain: 'Hipertrofia',
      health: 'Saúde e Bem-estar',
      performance: 'Performance Atlética',
    };
    return labels[goal] || goal;
  };
  
  const getLevelLabel = (level: string) => {
    const labels: Record<string, string> = {
      beginner: 'Iniciante',
      intermediate: 'Intermediário',
      advanced: 'Avançado',
    };
    return labels[level] || level;
  };
  
  const getLocationLabel = (location: string) => {
    const labels: Record<string, string> = {
      home: 'Em Casa',
      gym: 'Academia',
      both: 'Ambos',
    };
    return labels[location] || location;
  };
  
  const getPlanLabel = (plan: string) => {
    const labels: Record<string, string> = {
      base: 'Plano Base',
      pro: 'Plano Pro',
      elite: 'Plano Elite',
    };
    return labels[plan] || plan;
  };
  
  if (!profile) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Profile Header */}
          <Card gradient>
            <div className="flex items-center gap-6">
              <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800 mb-1">{user?.fullName}</h1>
                <p className="text-slate-600">{user?.email}</p>
              </div>
            </div>
          </Card>
          
          {/* Current Plan */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800">Plano Atual</h2>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl text-white shadow-lg">
                <Crown className="w-4 h-4" />
                <span className="font-semibold text-sm">{getPlanLabel(profile.currentPlan)}</span>
              </div>
            </div>
            <p className="text-slate-600 mb-4">
              Você está no plano {getPlanLabel(profile.currentPlan)}. Faça upgrade para desbloquear mais recursos!
            </p>
            <Button variant="primary">Gerenciar Plano</Button>
          </Card>
          
          {/* Profile Info */}
          <Card>
            <h2 className="text-xl font-bold text-slate-800 mb-6">Informações do Perfil</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-3 bg-emerald-100 rounded-xl">
                  <Target className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Objetivo</p>
                  <p className="font-semibold text-slate-800">{getGoalLabel(profile.goal)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-3 bg-teal-100 rounded-xl">
                  <User className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Nível de Fitness</p>
                  <p className="font-semibold text-slate-800">{getLevelLabel(profile.fitnessLevel)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Frequência Semanal</p>
                  <p className="font-semibold text-slate-800">{profile.weeklyFrequency}x por semana</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <MapPin className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-600">Local de Treino</p>
                  <p className="font-semibold text-slate-800">{getLocationLabel(profile.trainingLocation)}</p>
                </div>
              </div>
              
              {profile.physicalRestrictions && (
                <div className="p-4 bg-amber-50 rounded-xl border-2 border-amber-200">
                  <p className="text-sm text-amber-800 font-medium mb-1">Restrições Físicas</p>
                  <p className="text-amber-700">{profile.physicalRestrictions}</p>
                </div>
              )}
            </div>
          </Card>
          
          {/* Training History */}
          <Card>
            <h2 className="text-xl font-bold text-slate-800 mb-6">Histórico de Treinos</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-emerald-50 rounded-xl">
                  <p className="text-3xl font-bold text-emerald-600 mb-1">12</p>
                  <p className="text-sm text-slate-600">Treinos Total</p>
                </div>
                <div className="text-center p-4 bg-teal-50 rounded-xl">
                  <p className="text-3xl font-bold text-teal-600 mb-1">3</p>
                  <p className="text-sm text-slate-600">Esta Semana</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <p className="text-3xl font-bold text-blue-600 mb-1">6h</p>
                  <p className="text-sm text-slate-600">Tempo Total</p>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Score History */}
          <Card>
            <h2 className="text-xl font-bold text-slate-800 mb-6">Histórico de Score</h2>
            <div className="space-y-3">
              {[
                { date: 'Hoje', score: 75 },
                { date: 'Ontem', score: 72 },
                { date: '2 dias atrás', score: 68 },
                { date: '3 dias atrás', score: 65 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-700">{item.date}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-600"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                    <span className="font-bold text-slate-800 w-8">{item.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};
