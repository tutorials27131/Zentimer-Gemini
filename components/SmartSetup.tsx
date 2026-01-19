
import React, { useState } from 'react';
import { getSmartTimerSuggestion } from '../services/geminiService';
import { SmartSuggestion } from '../types';

interface SmartSetupProps {
  onApply: (suggestion: SmartSuggestion) => void;
}

const SmartSetup: React.FC<SmartSetupProps> = ({ onApply }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SmartSuggestion | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    const result = await getSmartTimerSuggestion(input);
    setSuggestion(result);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md mx-auto mt-12 p-6 rounded-3xl bg-slate-900/50 border border-slate-800 backdrop-blur-xl shadow-2xl">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4"></path><path d="m16.2 4.8-2.8 2.8"></path><path d="M22 12h-4"></path><path d="m19.2 16.2-2.8-2.8"></path><path d="M12 22v-4"></path><path d="m7.8 19.2 2.8-2.8"></path><path d="M2 12h4"></path><path d="m4.8 7.8 2.8-2.8"></path></svg>
        </div>
        <h3 className="text-lg font-bold text-white tracking-tight">Smart Setup</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., 'Soft boiled egg' or 'Power nap'"
          className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute right-2 top-2 px-4 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
        >
          {loading ? '...' : 'Ask AI'}
        </button>
      </form>

      {suggestion && (
        <div className="mt-4 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-indigo-400">{suggestion.label}</h4>
            <span className="text-xs font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">
              {Math.floor(suggestion.durationSeconds / 60)}m {suggestion.durationSeconds % 60}s
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-tight mb-3 italic">
            "{suggestion.reasoning}"
          </p>
          <button
            onClick={() => {
              onApply(suggestion);
              setSuggestion(null);
              setInput('');
            }}
            className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg text-sm font-bold transition-all shadow-lg shadow-indigo-500/20"
          >
            Apply Smart Preset
          </button>
        </div>
      )}
    </div>
  );
};

export default SmartSetup;
