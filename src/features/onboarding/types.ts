import type { Timestamp } from 'firebase/firestore';

// ─── Domain types ────────────────────────────────────────────────

export type Goal =
  | 'strength'
  | 'muscle'
  | 'endurance'
  | 'mobility'
  | 'fitness'
  | 'wellbeing';

export type WorkoutLocation = 'home' | 'gym' | 'outdoor' | 'mixed';

export type Equipment =
  | 'none'
  | 'dumbbells'
  | 'resistance-bands'
  | 'mat'
  | 'bench'
  | 'pull-up-bar'
  | 'kettlebell'
  | 'machines'
  | 'bike'
  | 'other';

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;
// 0 = niedziela, 1 = poniedziałek, ..., 6 = sobota

export type PreferredTime = 'morning' | 'afternoon' | 'evening' | 'anytime';

export type Units = 'metric' | 'imperial';

export type Duration = 15 | 20 | 30 | 45 | 60;

export type ExperienceLevel = 1 | 2 | 3 | 4 | 5;

export interface UserProfile {
  email: string;
  displayName: string;

  // Info podstawowe (opcjonalne)
  age?: number;
  heightCm?: number;
  weightKg?: number;
  units: Units;

  // Preferencje treningowe
  experienceLevel: ExperienceLevel;
  goals: Goal[];
  workoutLocations: WorkoutLocation[];
  equipment: Equipment[];
  preferredDays: DayOfWeek[];
  preferredDuration: Duration;
  preferredTime: PreferredTime;

  // Bezpieczeństwo (opcjonalne)
  limitationsNote?: string;

  // Stan
  onboardingCompleted: boolean;
  onboardingCompletedAt?: Timestamp;
  onboardingVersion: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;

  // Postęp
  xp: number;
  level: number;
}

// ─── Draft (working state during onboarding) ─────────────────────

export interface OnboardingData {
  age: string;
  heightCm: string;
  weightKg: string;
  units: Units;

  experienceLevel: ExperienceLevel | null;
  goals: Goal[];
  workoutLocations: WorkoutLocation[];
  equipment: Equipment[];
  preferredDays: DayOfWeek[];
  preferredDuration: Duration | null;
  preferredTime: PreferredTime | null;

  limitationsNote: string;
}

export interface OnboardingDraft {
  step: number;
  data: OnboardingData;
}

export function emptyOnboardingData(): OnboardingData {
  return {
    age: '',
    heightCm: '',
    weightKg: '',
    units: 'metric',
    experienceLevel: null,
    goals: [],
    workoutLocations: [],
    equipment: [],
    preferredDays: [],
    preferredDuration: null,
    preferredTime: null,
    limitationsNote: ''
  };
}

export function emptyDraft(): OnboardingDraft {
  return { step: 0, data: emptyOnboardingData() };
}

// ─── Opcje do wyświetlenia ───────────────────────────────────────

export interface OptionDef<T extends string | number> {
  value: T;
  labelKey: string;
  descriptionKey?: string;
}

export const EXPERIENCE_OPTIONS: OptionDef<ExperienceLevel>[] = [
  {
    value: 1,
    labelKey: 'onboarding.experience.level1',
    descriptionKey: 'onboarding.experience.level1Desc'
  },
  {
    value: 2,
    labelKey: 'onboarding.experience.level2',
    descriptionKey: 'onboarding.experience.level2Desc'
  },
  {
    value: 3,
    labelKey: 'onboarding.experience.level3',
    descriptionKey: 'onboarding.experience.level3Desc'
  },
  {
    value: 4,
    labelKey: 'onboarding.experience.level4',
    descriptionKey: 'onboarding.experience.level4Desc'
  },
  {
    value: 5,
    labelKey: 'onboarding.experience.level5',
    descriptionKey: 'onboarding.experience.level5Desc'
  }
];

export const GOAL_OPTIONS: OptionDef<Goal>[] = [
  {
    value: 'strength',
    labelKey: 'onboarding.goals.strength',
    descriptionKey: 'onboarding.goals.strengthDesc'
  },
  {
    value: 'muscle',
    labelKey: 'onboarding.goals.muscle',
    descriptionKey: 'onboarding.goals.muscleDesc'
  },
  {
    value: 'endurance',
    labelKey: 'onboarding.goals.endurance',
    descriptionKey: 'onboarding.goals.enduranceDesc'
  },
  {
    value: 'mobility',
    labelKey: 'onboarding.goals.mobility',
    descriptionKey: 'onboarding.goals.mobilityDesc'
  },
  {
    value: 'fitness',
    labelKey: 'onboarding.goals.fitness',
    descriptionKey: 'onboarding.goals.fitnessDesc'
  },
  {
    value: 'wellbeing',
    labelKey: 'onboarding.goals.wellbeing',
    descriptionKey: 'onboarding.goals.wellbeingDesc'
  }
];

export const LOCATION_OPTIONS: OptionDef<WorkoutLocation>[] = [
  {
    value: 'home',
    labelKey: 'onboarding.location.home',
    descriptionKey: 'onboarding.location.homeDesc'
  },
  {
    value: 'gym',
    labelKey: 'onboarding.location.gym',
    descriptionKey: 'onboarding.location.gymDesc'
  },
  {
    value: 'outdoor',
    labelKey: 'onboarding.location.outdoor',
    descriptionKey: 'onboarding.location.outdoorDesc'
  },
  {
    value: 'mixed',
    labelKey: 'onboarding.location.mixed',
    descriptionKey: 'onboarding.location.mixedDesc'
  }
];

export const EQUIPMENT_OPTIONS: OptionDef<Equipment>[] = [
  { value: 'none', labelKey: 'onboarding.equipment.none' },
  { value: 'dumbbells', labelKey: 'onboarding.equipment.dumbbells' },
  { value: 'resistance-bands', labelKey: 'onboarding.equipment.bands' },
  { value: 'mat', labelKey: 'onboarding.equipment.mat' },
  { value: 'bench', labelKey: 'onboarding.equipment.bench' },
  { value: 'pull-up-bar', labelKey: 'onboarding.equipment.pullUpBar' },
  { value: 'kettlebell', labelKey: 'onboarding.equipment.kettlebell' },
  { value: 'machines', labelKey: 'onboarding.equipment.machines' },
  { value: 'bike', labelKey: 'onboarding.equipment.bike' },
  { value: 'other', labelKey: 'onboarding.equipment.other' }
];

export const DURATION_OPTIONS: OptionDef<Duration>[] = [
  { value: 15, labelKey: 'onboarding.time.minutes15' },
  { value: 20, labelKey: 'onboarding.time.minutes20' },
  { value: 30, labelKey: 'onboarding.time.minutes30' },
  { value: 45, labelKey: 'onboarding.time.minutes45' },
  { value: 60, labelKey: 'onboarding.time.minutes60' }
];

export const TIME_OF_DAY_OPTIONS: OptionDef<PreferredTime>[] = [
  { value: 'morning', labelKey: 'onboarding.time.morning' },
  { value: 'afternoon', labelKey: 'onboarding.time.afternoon' },
  { value: 'evening', labelKey: 'onboarding.time.evening' },
  { value: 'anytime', labelKey: 'onboarding.time.anytime' }
];

// Dni tygodnia — 0=niedziela, 1=poniedziałek, ...
export const DAY_OPTIONS: OptionDef<DayOfWeek>[] = [
  { value: 0, labelKey: 'onboarding.time.daySun' },
  { value: 1, labelKey: 'onboarding.time.dayMon' },
  { value: 2, labelKey: 'onboarding.time.dayTue' },
  { value: 3, labelKey: 'onboarding.time.dayWed' },
  { value: 4, labelKey: 'onboarding.time.dayThu' },
  { value: 5, labelKey: 'onboarding.time.dayFri' },
  { value: 6, labelKey: 'onboarding.time.daySat' }
];

// ─── Stałe ───────────────────────────────────────────────────────

export const ONBOARDING_VERSION = 1;
export const TOTAL_STEPS = 8;

// Zakresy walidacji
export const AGE_MIN = 13;
export const AGE_MAX = 100;
export const HEIGHT_MIN = 100;
export const HEIGHT_MAX = 250;
export const WEIGHT_MIN = 30;
export const WEIGHT_MAX = 300;
