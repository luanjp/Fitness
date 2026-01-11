import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, TrendingUp, Calendar, MapPin, AlertCircle } from 'lucide-react';
import { useOnboardingStore } from '../store/useOnboardingStore';
import { useUserStore } from '../store/useUserStore';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

const steps = [
  {
    id: 0,
    title: 'Qual é seu objetivo principal?',
    icon: Target,
    field: 'goal',
    options: [
      { value: 'weight_loss', label: 'Emagrecimento', emoji: '🔥' },
      { value: 'muscle_gain', label: 'Hipertrofia', emoji: '💪' },
      { value: 'health', label: 'Saúde e Bem-estar', emoji: '❤️' },
      { value: 'performance', label: 'Performance Atlética', emoji: '⚡' },
    ],
  },
  {
    id: 1,
    title: 'Qual seu nível atual?',
    icon: TrendingUp,
    field: 'fitnessLevel',
    options: [
      { value: 'beginner', label: 'Iniciante', description: 'Pouca ou nenhuma experiência' },
      { value: 'intermediate', label: 'Intermediário', description: '6-12 meses de treino regular' },
      { value: 'advanced', label: 'Avançado', description: 'Mais de 1 ano de treino consistente' },
    ],
  },
  {
    id: 2,
    title: 'Quantos dias pode treinar por semana?',
    icon: Calendar,
    field: 'weeklyFrequency',
    options: [
      { value: 2, label: '2 dias', description: 'Rotina mais leve' },
      { value: 3, label: '3 dias', description: 'Equilíbrio ideal' },
      { value: 4, label: '4 dias', description: 'Treino intenso' },
      { value: 5, label: '5+ dias', description: 'Máxima dedicação' },
    ],
  },
  {
    id: 3,
    title: 'Onde vai treinar?',
    icon: MapPin,
    field: 'trainingLocation',
    options: [
      { value: 'home', label: 'Em Casa', description: 'Equipamento mínimo' },
      { value: 'gym', label: 'Academia', description: 'Equipamento completo' },
      { value: 'both', label: 'Ambos', description: 'Flexibilidade total' },
    ],
  },
  {
    id: 4,
    title: 'Possui alguma restrição física?',
    icon: AlertCircle,
    field: 'physicalRestrictions',
    isTextarea: true,
  },
];

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { data, currentStep, updateData, nextStep, previousStep, complete } = useOnboardingStore();
  const setProfile = useUserStore((state) => state.setProfile);
  
  const currentStepData = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  
  const handleOptionSelect = (value: string | number) => {
    updateData({ [currentStepData.field]: value });
  };
  
  const handleNext = () => {
    if (isLastStep) {
      // Complete onboarding and save profile
      const profile = {
        goal: data.goal || '',
        fitnessLevel: data.fitnessLevel || '',
        weeklyFrequency: data.weeklyFrequency || 3,
        trainingLocation: data.trainingLocation || '',
        physicalRestrictions: data.physicalRestrictions || '',
        currentPlan: 'base' as const,
        score: 0,
      };
      
      setProfile(profile);
      complete();
      navigate('/dashboard');
    } else {
      nextStep();
    }
  };
  
  const canProceed = () => {
    const value = data[currentStepData.field as keyof typeof data];
    return value !== undefined && value !== '';
  };
  
  const Icon = currentStepData.icon;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4">
      <div className="max-w-2xl mx-auto py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600">
              Etapa {currentStep + 1} de {steps.length}
            </span>
            <span className="text-sm font-medium text-emerald-600">
              {Math.round(((currentStep + 1) / steps.length) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Step Content */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30">
              <Icon className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800">{currentStepData.title}</h1>
          </div>
          
          {currentStepData.isTextarea ? (
            <textarea
              className="w-full px-6 py-4 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 outline-none resize-none"
              rows={4}
              placeholder="Descreva suas restrições físicas, lesões ou condições médicas (opcional)"
              value={data[currentStepData.field as keyof typeof data] as string || ''}
              onChange={(e) => handleOptionSelect(e.target.value)}
            />
          ) : (
            <div className="grid gap-4">
              {currentStepData.options?.map((option) => (
                <Card
                  key={option.value}
                  hover
                  className={`cursor-pointer transition-all ${
                    data[currentStepData.field as keyof typeof data] === option.value
                      ? 'ring-4 ring-emerald-500 bg-emerald-50 border-emerald-500'
                      : 'hover:border-emerald-200'
                  }`}
                  onClick={() => handleOptionSelect(option.value)}
                >
                  <div className="flex items-start gap-4">
                    {'emoji' in option && (
                      <span className="text-3xl">{option.emoji}</span>
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-800 mb-1">
                        {option.label}
                      </h3>
                      {'description' in option && (
                        <p className="text-sm text-slate-600">{option.description}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
        
        {/* Navigation */}
        <div className="flex gap-4">
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={previousStep}
              className="flex-1"
            >
              Voltar
            </Button>
          )}
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={!canProceed()}
            className={currentStep === 0 ? 'flex-1' : 'flex-1'}
          >
            {isLastStep ? 'Começar' : 'Próximo'}
          </Button>
        </div>
      </div>
    </div>
  );
};
