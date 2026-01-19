
import React from 'react';

interface TimerDisplayProps {
  secondsLeft: number;
  totalSeconds: number;
  label: string;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ secondsLeft, totalSeconds, label }) => {
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const percentage = totalSeconds > 0 ? (secondsLeft / totalSeconds) * 100 : 100;
  const strokeDasharray = 2 * Math.PI * 45;
  const strokeDashoffset = strokeDasharray * (1 - percentage / 100);

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-md mx-auto aspect-square">
      {/* Background Circle */}
      <svg className="absolute w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
          stroke="rgba(30, 41, 59, 0.5)"
          strokeWidth="4"
        />
        {/* Progress Circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
          stroke="url(#timerGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          style={{
            strokeDasharray: `${strokeDasharray}`,
            strokeDashoffset: `${strokeDashoffset}`,
            transition: 'stroke-dashoffset 1s linear'
          }}
        />
        <defs>
          <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>

      <div className="z-10 text-center">
        <p className="text-slate-400 text-sm font-medium tracking-widest uppercase mb-1">
          {label || 'Current Session'}
        </p>
        <h2 className="text-7xl md:text-8xl font-mono font-bold tracking-tighter text-white tabular-nums">
          {formatTime(secondsLeft)}
        </h2>
      </div>
    </div>
  );
};

export default TimerDisplay;
