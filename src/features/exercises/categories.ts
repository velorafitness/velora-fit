import type { ExerciseCategoryDef, ExerciseCategory } from './types';

export const CATEGORIES: ExerciseCategoryDef[] = [
  {
    id: 'legs',
    labelKey: 'exercises.categories.legs',
    descriptionKey: 'exercises.categories.legsDesc',
    icon: 'Footprints'
  },
  {
    id: 'glutes',
    labelKey: 'exercises.categories.glutes',
    descriptionKey: 'exercises.categories.glutesDesc',
    icon: 'Circle'
  },
  {
    id: 'chest',
    labelKey: 'exercises.categories.chest',
    descriptionKey: 'exercises.categories.chestDesc',
    icon: 'Heart'
  },
  {
    id: 'back',
    labelKey: 'exercises.categories.back',
    descriptionKey: 'exercises.categories.backDesc',
    icon: 'Move'
  },
  {
    id: 'shoulders',
    labelKey: 'exercises.categories.shoulders',
    descriptionKey: 'exercises.categories.shouldersDesc',
    icon: 'ArrowUpFromLine'
  },
  {
    id: 'arms',
    labelKey: 'exercises.categories.arms',
    descriptionKey: 'exercises.categories.armsDesc',
    icon: 'Dumbbell'
  },
  {
    id: 'core',
    labelKey: 'exercises.categories.core',
    descriptionKey: 'exercises.categories.coreDesc',
    icon: 'Target'
  },
  {
    id: 'full-body',
    labelKey: 'exercises.categories.fullBody',
    descriptionKey: 'exercises.categories.fullBodyDesc',
    icon: 'User'
  },
  {
    id: 'mobility',
    labelKey: 'exercises.categories.mobility',
    descriptionKey: 'exercises.categories.mobilityDesc',
    icon: 'Wind'
  },
  {
    id: 'conditioning',
    labelKey: 'exercises.categories.conditioning',
    descriptionKey: 'exercises.categories.conditioningDesc',
    icon: 'Activity'
  }
];

export function getCategoryDef(id: ExerciseCategory): ExerciseCategoryDef {
  const def = CATEGORIES.find((c) => c.id === id);
  if (!def) throw new Error(`Unknown category: ${id}`);
  return def;
}
