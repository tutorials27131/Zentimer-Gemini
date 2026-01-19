
import React from 'react';
import { Play, Pause, RotateCcw, Settings2 } from 'lucide-react';

// Note: Lucide icons can be simulated with SVG if the package is unavailable, 
// but assuming we can use popular libraries as per instructions.
// Providing basic SVG fallbacks just in case.

const PlayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M5 3l14 9-14 9V3z"/></svg>
);
const PauseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
);
const ResetIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
);

interface ControlsProps {
  isActive: boolean;
  onToggle: () => void;
  onReset: () => void;
  onOpenSettings: () => void;
}

const Controls: React.FC<ControlsProps> = ({ isActive, onToggle, onReset, onOpenSettings }) => {
  return (
    <div className="flex items-center justify-center gap-6 mt-8">
      <button
        onClick={onOpenSettings}
        className="p-3 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-all duration-200 border border-slate-700/50"
        title="Settings"
      >
        <Settings2 size={24} />
      </button>

      <button
        onClick={onToggle}
        className={`w-20 h-20 flex items-center justify-center rounded-full transition-all duration-300 transform active:scale-95 shadow-xl ${
          isActive 
            ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20' 
            : 'bg-indigo-500 hover:bg-indigo-600 shadow-indigo-500/20'
        }`}
      >
        {isActive ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        onClick={onReset}
        className="p-3 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700/50 rounded-full transition-all duration-200 border border-slate-700/50"
        title="Reset"
      >
        <ResetIcon />
      </button>
    </div>
  );
};

// Mock Lucide components for portability
const Settings2 = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>
);

export default Controls;
