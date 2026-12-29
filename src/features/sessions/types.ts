import type { Timestamp } from 'firebase/firestore';

export type SessionFeeling = 1 | 2 | 3 | 4;

export type SessionStatus = 'completed';

export type SessionType = 'single-exercise' | 'multi-exercise';

export interface SessionSet {
  setNumber: number;
  durationSeconds: number;
  completed: boolean;
  skipped: boolean;
}

export interface SessionExercise {
  exerciseId: string;
  sets: SessionSet[];
}

export interface SessionSetup {
  exerciseId: string;
  sets: number;
  durationSeconds: number;
  restSeconds: number;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  durationSeconds: number;
  restSeconds: number;
}

export interface WorkoutSetup {
  planId?: string;
  exercises: WorkoutExercise[];
  transitionSeconds: number;
}

export interface WorkoutCompletedSet {
  exerciseId: string;
  setNumber: number;
  durationSeconds: number;
  completed: boolean;
  skipped: boolean;
}

export interface WorkoutSession {
  id: string;
  type: SessionType;
  status: SessionStatus;
  exerciseId?: string;
  planId?: string;
  exercises?: SessionExercise[];
  startedAt: Timestamp;
  completedAt: Timestamp;
  durationSeconds: number;
  sets?: SessionSet[];
  feeling?: SessionFeeling;
  note?: string;
  awardedXp: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export const XP_REWARDS = {
  'single-exercise': 10
} as const;

export const SETS_MIN = 1;
export const SETS_MAX = 10;
export const SETS_DEFAULT = 3;

export const DURATION_MIN = 10;
export const DURATION_MAX = 300;
export const DURATION_DEFAULT = 45;

export const REST_MIN = 0;
export const REST_MAX = 300;
export const REST_DEFAULT = 45;

export function defaultSetup(
  exerciseId: string,
  defaultDuration: number
): SessionSetup {
  return {
    exerciseId,
    sets: SETS_DEFAULT,
    durationSeconds: Math.min(
      Math.max(defaultDuration, DURATION_MIN),
      DURATION_MAX
    ),
    restSeconds: REST_DEFAULT
  };
}
