import React from 'react';
import { CheckCircle2, Circle, Play } from 'lucide-react';
import { Card } from './Card';
import { Exercise } from '../store/useWorkoutStore';

interface ExerciseCardProps {
  exercise: Exercise;
  sets?: number;
  reps?: string;
  rest?: number;
  completed?: boolean;
  onToggleComplete?: () => void;
  showVideo?: boolean;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  sets,
  reps,
  rest,
  completed = false,
  onToggleComplete,
  showVideo = false,
}) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };
  
  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'Iniciante';
      case 'intermediate':
        return 'Intermediário';
      case 'advanced':
        return 'Avançado';
      default:
        return difficulty;
    }
  };
  
  return (
    <Card className={`${completed ? 'bg-emerald-50 border-2 border-emerald-200' : ''} ${onToggleComplete ? 'cursor-pointer' : ''}`} onClick={onToggleComplete}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            {onToggleComplete && (
              <button
                className="flex-shrink-0"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleComplete();
                }}
              >
                {completed ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-400" />
                )}
              </button>
            )}
            <div>
              <h3 className="font-semibold text-slate-800">{exercise.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-slate-600">{exercise.muscleGroup}</span>
                <span className="text-slate-300">•</span>
                <span className={`text-xs px-2 py-1 rounded-lg font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                  {getDifficultyLabel(exercise.difficulty)}
                </span>
              </div>
            </div>
          </div>
          
          {(sets || reps || rest) && (
            <div className="flex items-center gap-4 mt-3 text-sm">
              {sets && (
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-slate-700">{sets}</span>
                  <span className="text-slate-500">séries</span>
                </div>
              )}
              {reps && (
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-slate-700">{reps}</span>
                  <span className="text-slate-500">reps</span>
                </div>
              )}
              {rest && (
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-slate-700">{rest}s</span>
                  <span className="text-slate-500">descanso</span>
                </div>
              )}
            </div>
          )}
          
          <p className="text-sm text-slate-600 mt-2">{exercise.description}</p>
          
          {exercise.equipment.length > 0 && (
            <div className="mt-2 flex gap-2">
              {exercise.equipment.map((eq, idx) => (
                <span key={idx} className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-lg">
                  {eq}
                </span>
              ))}
            </div>
          )}
        </div>
        
        {showVideo && exercise.videoUrl && (
          <a
            href={exercise.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 p-3 bg-emerald-100 hover:bg-emerald-200 rounded-xl transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Play className="w-5 h-5 text-emerald-700" />
          </a>
        )}
      </div>
    </Card>
  );
};
