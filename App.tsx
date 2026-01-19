
import React, { useState, useEffect, useCallback, useRef } from 'react';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';
import SmartSetup from './components/SmartSetup';
import { TimerState, SmartSuggestion } from './types';

const App: React.FC = () => {
  const [timer, setTimer] = useState<TimerState>({
    secondsLeft: 1500, // 25 mins default
    totalSeconds: 1500,
    isActive: false,
    isPaused: false,
    label: 'Focus Session'
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleTimer = useCallback(() => {
    setTimer(prev => ({ ...prev, isActive: !prev.isActive }));
  }, []);

  const resetTimer = useCallback(() => {
    setTimer(prev => ({
      ...prev,
      secondsLeft: prev.totalSeconds,
      isActive: false
    }));
  }, []);

  const applySmartSuggestion = (suggestion: SmartSuggestion) => {
    setTimer({
      secondsLeft: suggestion.durationSeconds,
      totalSeconds: suggestion.durationSeconds,
      isActive: false,
      isPaused: false,
      label: suggestion.label
    });
  };

  useEffect(() => {
    let interval: number | null = null;
    if (timer.isActive && timer.secondsLeft > 0) {
      interval = window.setInterval(() => {
        setTimer(prev => {
          if (prev.secondsLeft <= 1) {
            if (interval) clearInterval(interval);
            return { ...prev, secondsLeft: 0, isActive: false };
          }
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        });
      }, 1000);
    } else if (timer.secondsLeft === 0 && timer.isActive === false) {
      // Alarm could play here
      console.log("Timer Finished!");
    }

    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [timer.isActive, timer.secondsLeft]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400 tracking-tighter sm:text-4xl">
          ZenTime AI
        </h1>
        <p className="text-slate-500 text-sm mt-1">Smart, beautiful, precise.</p>
      </header>

      <main className="w-full max-w-4xl flex flex-col items-center">
        <TimerDisplay 
          secondsLeft={timer.secondsLeft} 
          totalSeconds={timer.totalSeconds}
          label={timer.label}
        />
        
        <Controls 
          isActive={timer.isActive}
          onToggle={toggleTimer}
          onReset={resetTimer}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        <SmartSetup onApply={applySmartSuggestion} />
      </main>

      {/* Settings Modal (Simplified) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Default Focus Time (minutes)</label>
                <div className="grid grid-cols-3 gap-2">
                  {[15, 25, 45].map(m => (
                    <button
                      key={m}
                      onClick={() => {
                        setTimer({
                          ...timer,
                          totalSeconds: m * 60,
                          secondsLeft: m * 60,
                          isActive: false
                        });
                        setIsSettingsOpen(false);
                      }}
                      className="py-2 bg-slate-800 hover:bg-indigo-500/20 text-slate-300 rounded-xl border border-slate-700 transition-all"
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Custom Minutes</label>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    min="1" 
                    max="999"
                    placeholder="Enter minutes"
                    className="flex-1 px-4 py-2 bg-slate-950/50 border border-slate-800 rounded-xl text-white outline-none focus:ring-1 focus:ring-indigo-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = parseInt((e.target as HTMLInputElement).value);
                        if (val > 0) {
                          setTimer({
                            ...timer,
                            totalSeconds: val * 60,
                            secondsLeft: val * 60,
                            isActive: false
                          });
                          setIsSettingsOpen(false);
                        }
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsSettingsOpen(false)}
              className="w-full mt-8 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <footer className="mt-auto pt-12 pb-6 text-slate-600 text-xs">
        &copy; {new Date().getFullYear()} ZenTime AI &bull; Built with Gemini 3 Pro
      </footer>
    </div>
  );
};

export default App;
