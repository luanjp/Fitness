import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from './Button';

interface TimerProps {
  initialSeconds: number;
  onComplete?: () => void;
  autoStart?: boolean;
}

export const Timer: React.FC<TimerProps> = ({ 
  initialSeconds, 
  onComplete,
  autoStart = false 
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  
  useEffect(() => {
    if (!isRunning || seconds <= 0) return;
    
    const interval = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          setIsRunning(false);
          onComplete?.();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isRunning, seconds, onComplete]);
  
  const toggle = () => setIsRunning(!isRunning);
  
  const reset = () => {
    setSeconds(initialSeconds);
    setIsRunning(false);
  };
  
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const percentage = ((initialSeconds - seconds) / initialSeconds) * 100;
  
  return (
    <div className="text-center">
      <div className="relative inline-block mb-4">
        <svg width="160" height="160" className="transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="#e5e7eb"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="#10b981"
            strokeWidth="10"
            fill="none"
            strokeDasharray={2 * Math.PI * 70}
            strokeDashoffset={2 * Math.PI * 70 * (1 - percentage / 100)}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-800">
              {minutes}:{remainingSeconds.toString().padStart(2, '0')}
            </div>
            <div className="text-sm text-slate-500">Descanso</div>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2 justify-center">
        <Button
          variant={isRunning ? 'secondary' : 'primary'}
          size="sm"
          onClick={toggle}
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        <Button variant="outline" size="sm" onClick={reset}>
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};
