
export interface TimerState {
  secondsLeft: number;
  totalSeconds: number;
  isActive: boolean;
  isPaused: boolean;
  label: string;
}

export interface SmartSuggestion {
  durationSeconds: number;
  label: string;
  reasoning: string;
}

export enum TimerAction {
  START,
  PAUSE,
  RESET,
  SET_TIME
}
