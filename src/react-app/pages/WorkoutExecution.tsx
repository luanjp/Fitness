import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Trophy, Timer as TimerIcon } from 'lucide-react';
import { useWorkoutStore } from '../store/useWorkoutStore';
import { getExerciseById } from '../data/exercises';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ExerciseCard } from '../components/ExerciseCard';
import { Timer } from '../components/Timer';

export const WorkoutExecution: React.FC = () => {
  const navigate = useNavigate();
  const { currentWorkout, completeExercise, completeWorkout, resetCurrentWorkout } = useWorkoutStore();
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [showTimer, setShowTimer] = useState(false);
  const [showCompletion, setShowCompletion] = useState(false);
  
  useEffect(() => {
    if (!currentWorkout) {
      navigate('/workouts');
    }
  }, [currentWorkout, navigate]);
  
  if (!currentWorkout) return null;
  
  const currentExerciseData = currentWorkout.exercises[currentExerciseIndex];
  const exercise = getExerciseById(currentExerciseData.exerciseId);
  
  if (!exercise) return null;
  
  const completedCount = currentWorkout.exercises.filter(ex => ex.completed).length;
  const totalExercises = currentWorkout.exercises.length;
  const progress = (completedCount / totalExercises) * 100;
  
  const handleCompleteExercise = () => {
    completeExercise(currentExerciseData.exerciseId);
    
    // Check if this is the last exercise
    if (currentExerciseIndex === totalExercises - 1) {
      setShowCompletion(true);
    } else {
      setShowTimer(true);
    }
  };
  
  const handleNextExercise = () => {
    setShowTimer(false);
    setCurrentExerciseIndex(prev => Math.min(prev + 1, totalExercises - 1));
  };
  
  const handlePreviousExercise = () => {
    setShowTimer(false);
    setCurrentExerciseIndex(prev => Math.max(prev - 1, 0));
  };
  
  const handleFinishWorkout = () => {
    completeWorkout();
    resetCurrentWorkout();
    navigate('/workouts');
  };
  
  const handleCancel = () => {
    resetCurrentWorkout();
    navigate('/workouts');
  };
  
  if (showCompletion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="max-w-md text-center">
          <div className="py-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/30 mb-6">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              Parabéns! 🎉
            </h2>
            <p className="text-lg text-slate-600 mb-6">
              Você completou o treino {currentWorkout.title}
            </p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-emerald-50 rounded-xl">
                <div className="text-2xl font-bold text-emerald-600">{totalExercises}</div>
                <div className="text-sm text-slate-600">Exercícios</div>
              </div>
              <div className="p-4 bg-teal-50 rounded-xl">
                <div className="text-2xl font-bold text-teal-600">~{currentWorkout.estimatedDuration}</div>
                <div className="text-sm text-slate-600">Minutos</div>
              </div>
            </div>
            <Button variant="primary" size="lg" fullWidth onClick={handleFinishWorkout}>
              Finalizar Treino
            </Button>
          </div>
        </Card>
      </div>
    );
  }
  
  if (showTimer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
        <Card className="max-w-md">
          <div className="text-center py-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Tempo de Descanso
            </h3>
            <Timer
              initialSeconds={currentExerciseData.restSeconds}
              onComplete={handleNextExercise}
              autoStart
            />
            <div className="mt-8">
              <Button variant="outline" onClick={handleNextExercise}>
                Pular Descanso
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 backdrop-blur-lg bg-white/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <Button variant="ghost" size="sm" onClick={handleCancel}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
            <div className="text-center">
              <h1 className="text-lg font-bold text-slate-800">{currentWorkout.title}</h1>
              <p className="text-sm text-slate-600">
                Exercício {currentExerciseIndex + 1} de {totalExercises}
              </p>
            </div>
            <div className="w-20"></div>
          </div>
          
          {/* Progress Bar */}
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Current Exercise */}
          <ExerciseCard
            exercise={exercise}
            sets={currentExerciseData.sets}
            reps={currentExerciseData.reps}
            rest={currentExerciseData.restSeconds}
            completed={currentExerciseData.completed}
            showVideo
          />
          
          {/* Exercise Notes */}
          {currentExerciseData.notes && (
            <Card className="bg-blue-50 border-2 border-blue-200">
              <div className="flex items-start gap-3">
                <TimerIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Nota</h3>
                  <p className="text-blue-800">{currentExerciseData.notes}</p>
                </div>
              </div>
            </Card>
          )}
          
          {/* Action Buttons */}
          <div className="space-y-3">
            {!currentExerciseData.completed ? (
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleCompleteExercise}
              >
                <CheckCircle2 className="w-5 h-5 mr-2" />
                Marcar como Concluído
              </Button>
            ) : (
              <div className="text-center py-4 bg-emerald-50 rounded-xl border-2 border-emerald-200">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-emerald-700 font-semibold">Exercício Concluído!</p>
              </div>
            )}
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                fullWidth
                onClick={handlePreviousExercise}
                disabled={currentExerciseIndex === 0}
              >
                Anterior
              </Button>
              <Button
                variant="outline"
                fullWidth
                onClick={handleNextExercise}
                disabled={currentExerciseIndex === totalExercises - 1}
              >
                Próximo
              </Button>
            </div>
          </div>
          
          {/* Exercise List */}
          <Card>
            <h3 className="font-bold text-slate-800 mb-4">Todos os Exercícios</h3>
            <div className="space-y-2">
              {currentWorkout.exercises.map((ex, idx) => {
                const exData = getExerciseById(ex.exerciseId);
                if (!exData) return null;
                
                return (
                  <div
                    key={ex.exerciseId}
                    className={`p-3 rounded-xl cursor-pointer transition-colors ${
                      idx === currentExerciseIndex
                        ? 'bg-emerald-100 border-2 border-emerald-300'
                        : ex.completed
                        ? 'bg-slate-50'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                    onClick={() => setCurrentExerciseIndex(idx)}
                  >
                    <div className="flex items-center gap-3">
                      {ex.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-slate-800">{exData.name}</p>
                        <p className="text-sm text-slate-600">
                          {ex.sets} x {ex.reps}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};
