import { firstStepsPlan } from './first-steps';
import type { WorkoutPlan } from '../types';

export const PLANS: WorkoutPlan[] = [firstStepsPlan];

export function getPlanById(id: string): WorkoutPlan | undefined {
  return PLANS.find((p) => p.id === id);
}
