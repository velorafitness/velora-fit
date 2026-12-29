import type { Timestamp } from 'firebase/firestore';

export type SessionFeeling = 1 | 2 | 3 | 4;
// 1 = komfortowo, 2 = w porządku, 3 = wymagająco, 4 = chcę zakończyć

export type SessionStatus = 'completed';

export type SessionType = 'single-exercise';

export interface SessionSet {
  setNumber: number;
  durationSeconds: number;
  completed: boolean;
  skipped: boolean;
}

export interface SessionSetup {
  exerciseId: string;
  sets: number;
  durationSeconds: number;
  restSeconds: number;
}

export interface WorkoutSession {
  id: string;
  type: SessionType;
  status: SessionStatus;
  exerciseId: string;
  startedAt: Timestamp;
  completedAt: Timestamp;
  durationSeconds: number;
  sets: SessionSet[];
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
