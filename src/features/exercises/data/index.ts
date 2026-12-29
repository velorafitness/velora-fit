import type { Exercise, ExerciseFamily } from '../types';

import { squatBodyweight } from './squat';
import { gluteBridge } from './glute-bridge';
import { wallPushup } from './wall-pushup';
import { deadBug } from './dead-bug';
import { catCow } from './cat-cow';

// ─── Registry ────────────────────────────────────────────────────

export const EXERCISES: Exercise[] = [
  squatBodyweight,
  gluteBridge,
  wallPushup,
  deadBug,
  catCow
];

export const EXERCISES_BY_ID: Record<string, Exercise> = EXERCISES.reduce(
  (acc, ex) => {
    acc[ex.id] = ex;
    return acc;
  },
  {} as Record<string, Exercise>
);

// ─── Families ────────────────────────────────────────────────────
// v0.5A — na razie 5 pojedynczych ćwiczeń (bez progresji między nimi).
// Rodziny będą rozbudowywane w kolejnych partiach.

export const FAMILIES: ExerciseFamily[] = [
  {
    id: 'family-push-horizontal',
    name: { pl: 'Wypychanie poziome', en: 'Horizontal Push' },
    description: {
      pl: 'Rodzina ćwiczeń wypychania w poziomie.',
      en: 'Horizontal push family.'
    },
    exerciseIds: ['push-horizontal-wall']
  },
  {
    id: 'family-squat',
    name: { pl: 'Przysiad', en: 'Squat' },
    exerciseIds: ['squat-bodyweight']
  },
  {
    id: 'family-hinge',
    name: { pl: 'Zawias biodrowy', en: 'Hip Hinge' },
    exerciseIds: ['hinge-glute-bridge']
  },
  {
    id: 'family-core-anti-extension',
    name: { pl: 'Stabilizacja tułowia', en: 'Core Anti-Extension' },
    exerciseIds: ['core-dead-bug']
  },
  {
    id: 'family-mobility',
    name: { pl: 'Mobilność', en: 'Mobility' },
    exerciseIds: ['mobility-cat-cow']
  }
];

export const FAMILIES_BY_ID: Record<string, ExerciseFamily> = FAMILIES.reduce(
  (acc, f) => {
    acc[f.id] = f;
    return acc;
  },
  {} as Record<string, ExerciseFamily>
);

// ─── Filters ─────────────────────────────────────────────────────

export const APPROVED_EXERCISES = EXERCISES.filter(
  (ex) => ex.reviewStatus === 'approved'
);

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES_BY_ID[id];
}

export function getExerciseBySlug(slug: string): Exercise | undefined {
  return EXERCISES.find((ex) => ex.slug === slug);
}
