import type { Translation } from '../i18n/ru';

export type ExerciseId = keyof Translation['exercises'];

export interface Exercise {
  id: ExerciseId;
  /** Number of repetitions per round */
  reps: number;
  /** Approximate duration for all reps, in seconds */
  durationSec: number;
  emoji: string;
}

export const GLASSES_PER_ROUND = 2;
/** Expected number of rounds — used for approximate progress only */
export const EXPECTED_ROUNDS = 8;
export const MIN_ROUNDS_TYPICAL = 6;
export const MAX_ROUNDS_TYPICAL = 12;

export const EXERCISES: Exercise[] = [
  { id: 'tadasana', reps: 8, durationSec: 60, emoji: '🌴' },
  { id: 'tiryakaTadasana', reps: 8, durationSec: 60, emoji: '🌾' },
  { id: 'katiChakrasana', reps: 8, durationSec: 60, emoji: '🔄' },
  { id: 'tiryakaBhujangasana', reps: 8, durationSec: 75, emoji: '🐍' },
  { id: 'udarakarshanasana', reps: 8, durationSec: 75, emoji: '🧘' },
];

/** Phases of a single practice round */
export type PracticePhase = 'drink' | 'exercise' | 'urge' | 'toilet' | 'clear';

export const COLORS = {
  primary: '#0E7490',
  primaryDark: '#155E75',
  primaryLight: '#E0F2FE',
  accent: '#F59E0B',
  background: '#F0F9FF',
  card: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#475569',
  border: '#CBD5E1',
  danger: '#DC2626',
  dangerLight: '#FEE2E2',
  success: '#16A34A',
  successLight: '#DCFCE7',
};

export function formatDuration(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}
