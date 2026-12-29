import type { Equipment } from '@/features/onboarding/types';

// ─── Enums / Union types ─────────────────────────────────────────

export type ExerciseCategory =
  | 'legs'
  | 'glutes'
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'arms'
  | 'core'
  | 'full-body'
  | 'mobility'
  | 'conditioning';

export type MovementPattern =
  | 'squat'
  | 'hinge'
  | 'push-horizontal'
  | 'push-vertical'
  | 'pull-horizontal'
  | 'pull-vertical'
  | 'lunge'
  | 'carry'
  | 'core-anti-extension'
  | 'core-anti-rotation'
  | 'core-anti-flexion'
  | 'core-flexion'
  | 'core-rotation'
  | 'mobility'
  | 'balance'
  | 'locomotion'
  | 'full-body';

export type MuscleGroup =
  | 'quadriceps'
  | 'hamstrings'
  | 'glutes-max'
  | 'glutes-med'
  | 'calves'
  | 'chest'
  | 'back-lats'
  | 'back-traps'
  | 'back-rhomboids'
  | 'lower-back'
  | 'shoulders-anterior'
  | 'shoulders-lateral'
  | 'shoulders-posterior'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'core-abs'
  | 'core-obliques'
  | 'core-stabilizers';

export type EquipmentType = Exclude<Equipment, 'none'>;

export type ImpactLevel = 'low' | 'medium' | 'high';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type ReviewStatus = 'draft' | 'pending-review' | 'approved' | 'archived';

export type MediaStatus = 'missing' | 'draft' | 'reviewed';

export type AudienceGroup =
  | 'general'
  | 'teen-beginner'
  | 'adult-beginner'
  | 'experienced'
  | 'supervised';

export type ProgressReadiness =
  | 'not-assessed'
  | 'keep-current'
  | 'review-technique'
  | 'possible-progression'
  | 'professional-review';

export type SafetyStatus =
  | 'general-information'
  | 'show-warning'
  | 'professional-review-recommended'
  | 'not-recommended-in-current-context';

export type ExerciseRelationType =
  | 'regression'
  | 'progression'
  | 'alternative'
  | 'variation';

// ─── Main entities ───────────────────────────────────────────────

export interface LocalizedText {
  pl: string;
  en: string;
}

export interface LocalizedList {
  pl: string[];
  en: string[];
}

export interface ExerciseSafetyProfile {
  recommendedAudiences: AudienceGroup[];
  supervisionRecommended: boolean;
  requiresProfessionalReview: boolean;
  warnings: string[];
}

export interface ExerciseMedia {
  videoUrl?: string;
  animationUrl?: string;
  thumbnailUrl?: string;
  illustrationType?: string;
  mediaStatus: MediaStatus;
  /** Źródło pliku (np. 'free-exercise-db') */
  source?: string;
  /** Licencja (np. 'CC0', 'public-domain') */
  license?: string;
  /** Dodatkowy opis widoczny w UI (np. ostrzeżenie o przybliżeniu) */
  note?: string;
}

export interface Exercise {
  id: string;
  slug: string;

  name: LocalizedText;
  description: LocalizedText;
  aliases: string[];

  category: ExerciseCategory;
  movementPattern: MovementPattern;
  secondaryPatterns: MovementPattern[];

  primaryMuscles: MuscleGroup[];
  secondaryMuscles: MuscleGroup[];

  equipment: EquipmentType[];
  equipmentAlternatives?: EquipmentType[][];

  difficulty: Difficulty;
  technicalDemand: Difficulty;
  impactLevel: ImpactLevel;
  hasJump: boolean;
  unilateral: boolean;
  closedChain: boolean;
  fatigueLevel?: Difficulty;

  beginnerFriendly: boolean;
  homeFriendly: boolean;

  cues: LocalizedList;
  commonMistakes: LocalizedList;
  breathing?: LocalizedText;
  tempo?: string;

  safetyNotes: LocalizedList;
  contraindications: string[];
  precautions: string[];

  progressionIds: string[];
  regressionIds: string[];
  alternativeIds: string[];

  media: ExerciseMedia;
  tags: string[];

  estimatedDuration?: number;
  sources?: string[];

  reviewStatus: ReviewStatus;
  version: number;
  createdAt: string;
  updatedAt: string;

  safetyProfile?: ExerciseSafetyProfile;
}

export interface ExerciseFamily {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  exerciseIds: string[];
}

export interface ExerciseRelation {
  targetExerciseId: string;
  relation: ExerciseRelationType;
  reason?: LocalizedText;
}

// ─── Category definitions ────────────────────────────────────────

export interface ExerciseCategoryDef {
  id: ExerciseCategory;
  labelKey: string;
  descriptionKey: string;
  icon: string;
  accent?: string;
}

// ─── Search / filter types ───────────────────────────────────────

export interface ExerciseFilterState {
  query: string;
  category: ExerciseCategory | 'all';
  noEquipment: boolean;
  homeFriendly: boolean;
  noJump: boolean;
  beginnerFriendly: boolean;
}

export function emptyFilter(): ExerciseFilterState {
  return {
    query: '',
    category: 'all',
    noEquipment: false,
    homeFriendly: false,
    noJump: false,
    beginnerFriendly: false
  };
}

// ─── Helpers ─────────────────────────────────────────────────────

export const DIFFICULTY_LABEL_KEYS: Record<Difficulty, string> = {
  1: 'exercises.difficulty.level1',
  2: 'exercises.difficulty.level2',
  3: 'exercises.difficulty.level3',
  4: 'exercises.difficulty.level4',
  5: 'exercises.difficulty.level5'
};

export const REVIEW_STATUS_LABEL_KEYS: Record<ReviewStatus, string> = {
  draft: 'exercises.reviewStatus.draft',
  'pending-review': 'exercises.reviewStatus.pendingReview',
  approved: 'exercises.reviewStatus.approved',
  archived: 'exercises.reviewStatus.archived'
};

export const IMPACT_LABEL_KEYS: Record<ImpactLevel, string> = {
  low: 'exercises.impact.low',
  medium: 'exercises.impact.medium',
  high: 'exercises.impact.high'
};
