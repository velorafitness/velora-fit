import type { Exercise } from '../types';

export const squatBodyweight: Exercise = {
  id: 'squat-bodyweight',
  slug: 'bodyweight-squat',

  name: {
    pl: 'Przysiad z masą własnego ciała',
    en: 'Bodyweight Squat'
  },

  description: {
    pl: 'Podstawowy ruch dolnej części ciała. Wzmacnia uda i pośladki, wspiera codzienną sprawność.',
    en: 'A foundational lower body movement. Strengthens thighs and glutes, supports everyday movement.'
  },

  aliases: ['przysiad', 'squat', 'przysiad klasyczny', 'przysiad bez sprzętu'],

  category: 'legs',
  movementPattern: 'squat',
  secondaryPatterns: [],

  primaryMuscles: ['quadriceps', 'glutes-max'],
  secondaryMuscles: ['hamstrings', 'glutes-med', 'core-abs'],

  equipment: [],

  difficulty: 2,
  technicalDemand: 2,
  impactLevel: 'low',
  hasJump: false,
  unilateral: false,
  closedChain: true,
  fatigueLevel: 2,

  beginnerFriendly: true,
  homeFriendly: true,

  cues: {
    pl: [
      'Stopy na szerokość barków, palce lekko na zewnątrz.',
      'Opuszczaj biodra w dół i do tyłu, jakbyś siadał na krzesło.',
      'Kolana podążają w kierunku palców.',
      'Wróć do pozycji wyjściowej, napinając pośladki.'
    ],
    en: [
      'Feet shoulder-width apart, toes slightly out.',
      'Lower your hips down and back, as if sitting into a chair.',
      'Knees track over your toes.',
      'Return to start, squeezing your glutes.'
    ]
  },

  commonMistakes: {
    pl: [
      'Kolana uciekają do środka.',
      'Pięty odrywają się od podłoża.',
      'Plecy zaokrąglają się w dół.'
    ],
    en: [
      'Knees collapsing inward.',
      'Heels lifting off the floor.',
      'Lower back rounding.'
    ]
  },

  breathing: {
    pl: 'Wdech w dół, wydech w górę.',
    en: 'Inhale down, exhale up.'
  },

  tempo: '2-0-2-0',

  safetyNotes: {
    pl: [
      'Wykonuj ruch w komfortowym zakresie. Nie musisz schodzić do samego dołu.',
      'Jeśli poczujesz ból kolan, zatrzymaj się i wybierz łatwiejszy wariant.'
    ],
    en: [
      'Move through a comfortable range. No need to go all the way down.',
      'If you feel knee pain, stop and pick a gentler variation.'
    ]
  },

  contraindications: [],
  precautions: ['osteoarthritis-knee', 'recent-knee-injury'],

  progressionIds: [],
  regressionIds: [],
  alternativeIds: [],

  media: {
    thumbnailUrl:
      'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Bodyweight_Squat/0.jpg',
    mediaStatus: 'draft',
    source: 'free-exercise-db',
    license: 'public-domain'
  },

  tags: [
    'beginner-friendly',
    'home-friendly',
    'no-equipment',
    'no-jump',
    'compound',
    'low-impact'
  ],

  estimatedDuration: 45,

  sources: [],

  reviewStatus: 'draft',
  version: 1,
  createdAt: '2026-12-28T00:00:00.000Z',
  updatedAt: '2026-12-28T00:00:00.000Z',

  safetyProfile: {
    recommendedAudiences: ['general', 'teen-beginner', 'adult-beginner'],
    supervisionRecommended: false,
    requiresProfessionalReview: false,
    warnings: []
  }
};
