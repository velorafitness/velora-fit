import type { Exercise } from '../types';

export const wallPushup: Exercise = {
  id: 'push-horizontal-wall',
  slug: 'wall-pushup',

  name: {
    pl: 'Pompka przy ścianie',
    en: 'Wall Push-up'
  },

  description: {
    pl: 'Łatwiejszy wariant pompki. Wprowadza ruch wypychania bez obciążania nadgarstków i barków w pełnym zakresie.',
    en: 'An easier variation of the push-up. Introduces pushing movement without full loading of wrists and shoulders.'
  },

  aliases: ['pompka', 'pompka na ścianie', 'wall pushup', 'pushup wall'],

  category: 'chest',
  movementPattern: 'push-horizontal',
  secondaryPatterns: [],

  primaryMuscles: ['chest', 'triceps'],
  secondaryMuscles: ['shoulders-anterior', 'core-abs'],

  equipment: [],

  difficulty: 1,
  technicalDemand: 1,
  impactLevel: 'low',
  hasJump: false,
  unilateral: false,
  closedChain: true,
  fatigueLevel: 1,

  beginnerFriendly: true,
  homeFriendly: true,

  cues: {
    pl: [
      'Stań w odległości ramienia od ściany. Dłonie na ścianie na wysokości barków, nieco szerzej niż barki.',
      'Trzymaj ciało w jednej linii od głowy do stóp.',
      'Zegnij łokcie, przybliżając klatkę piersiową do ściany.',
      'Odepchnij się od ściany, wracając do pozycji wyjściowej.'
    ],
    en: [
      "Stand an arm's length from the wall. Hands on the wall at shoulder height, slightly wider than shoulders.",
      'Keep your body in a straight line from head to feet.',
      'Bend your elbows, bringing your chest toward the wall.',
      'Push back from the wall to the starting position.'
    ]
  },

  commonMistakes: {
    pl: [
      'Biodra opadają lub wypiętrzają się w trakcie ruchu.',
      'Dłonie zbyt nisko lub zbyt wysoko.',
      'Łokcie uciekają na boki pod kątem 90°.'
    ],
    en: [
      'Hips sagging or piking during the movement.',
      'Hands placed too low or too high.',
      'Elbows flaring out to 90°.'
    ]
  },

  breathing: {
    pl: 'Wdech w dół, wydech w górę.',
    en: 'Inhale down, exhale up.'
  },

  tempo: '2-0-2-0',

  safetyNotes: {
    pl: [
      'Jeśli poczujesz ból w nadgarstkach, zmniejsz zakres ruchu lub rozważ inny wariant.',
      'Wykonuj ruch powoli, ze świadomością pozycji ciała.'
    ],
    en: [
      'If you feel wrist pain, reduce the range or consider a different variation.',
      'Move slowly, keeping awareness of your body position.'
    ]
  },

  contraindications: [],
  precautions: ['wrist-pain', 'shoulder-impingement'],

  progressionIds: [],
  regressionIds: [],
  alternativeIds: [],

  media: {
    thumbnailUrl:
      'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Push-Up_Wide/0.jpg',
    mediaStatus: 'draft',
    source: 'free-exercise-db',
    license: 'public-domain',
    note: 'Pompka standardowa – wersja przy ścianie to łatwiejszy wariant.'
  },

  tags: [
    'beginner-friendly',
    'home-friendly',
    'no-equipment',
    'no-jump',
    'low-impact',
    'compound',
    'regression'
  ],

  estimatedDuration: 40,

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
