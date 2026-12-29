import type { WorkoutPlan } from '../types';

export const firstStepsPlan: WorkoutPlan = {
  id: 'first-steps',
  name: {
    pl: 'Pierwsze kroki',
    en: 'First Steps'
  },
  description: {
    pl: 'Pięć podstawowych ćwiczeń, które wprowadzą Cię w ruch. Bez sprzętu, we własnym tempie.',
    en: 'Five foundational exercises that introduce you to movement. No equipment, at your own pace.'
  },
  difficulty: 1,
  estimatedDurationMinutes: 15,
  exercises: [
    { exerciseId: 'bodyweight-squat', sets: 3, durationSeconds: 30, restSeconds: 30 },
    { exerciseId: 'glute-bridge', sets: 3, durationSeconds: 30, restSeconds: 30 },
    { exerciseId: 'push-up', sets: 3, durationSeconds: 30, restSeconds: 30 },
    { exerciseId: 'plank', sets: 3, durationSeconds: 30, restSeconds: 30 },
    { exerciseId: 'bird-dog', sets: 3, durationSeconds: 30, restSeconds: 30 }
  ],
  transitionSeconds: 10,
  sessionsPerWeek: 3,
  tags: ['beginner', 'no-equipment', 'home'],
  isActive: true
};
