import type { WorkoutExercise } from '@/features/sessions/types';

export type PlanExercise = WorkoutExercise;

export interface WorkoutPlan {
  id: string;
  name: { pl: string; en: string };
  description: { pl: string; en: string };
  difficulty: 1 | 2 | 3 | 4 | 5;
  estimatedDurationMinutes: number;
  exercises: PlanExercise[];
  transitionSeconds: number;
  sessionsPerWeek?: number;
  tags: string[];
  isActive: boolean;
}
