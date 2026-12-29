import type { Exercise } from '../types';

export const gluteBridge: Exercise = {
  id: 'hinge-glute-bridge',
  slug: 'glute-bridge',

  name: {
    pl: 'Most biodrowy',
    en: 'Glute Bridge'
  },

  description: {
    pl: 'Łagodny ruch wzmacniający pośladki i tył ud. Dobry start dla osób, które chcą nauczyć się pracy bioder.',
    en: 'A gentle exercise strengthening glutes and hamstrings. A good start for learning hip movement.'
  },

  aliases: ['most', 'mostek', 'glute bridge', 'bridge'],

  category: 'glutes',
  movementPattern: 'hinge',
  secondaryPatterns: [],

  primaryMuscles: ['glutes-max'],
  secondaryMuscles: ['hamstrings', 'core-abs', 'glutes-med'],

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
      'Połóż się na plecach, stopy płasko na podłodze, kolana zgięte.',
      'Stopy ustaw w odległości mniej więcej szerokości bioder.',
      'Naciskaj piętami w podłogę i unoś biodra, aż ciało utworzy linię od kolan do barków.',
      'Na chwilę zatrzymaj się w górze, napinając pośladki. Powoli opuść biodra.'
    ],
    en: [
      'Lie on your back, feet flat on the floor, knees bent.',
      'Place feet roughly hip-width apart.',
      'Press through your heels and lift your hips until your body forms a line from knees to shoulders.',
      'Briefly pause at the top, squeezing your glutes. Slowly lower your hips.'
    ]
  },

  commonMistakes: {
    pl: [
      'Wypychanie bioder w górę nadmiernym wygięciem dolnej części pleców.',
      'Stopy zbyt daleko od pośladków.',
      'Brak pełnego wyprostu bioder w górnej fazie.'
    ],
    en: [
      'Arching the lower back instead of using glutes.',
      'Feet placed too far from the hips.',
      'Not reaching full hip extension at the top.'
    ]
  },

  breathing: {
    pl: 'Wydech w górę, wdech w dół.',
    en: 'Exhale up, inhale down.'
  },

  tempo: '2-1-2-0',

  safetyNotes: {
    pl: [
      'Głowa i kark pozostają w neutralnej pozycji — nie unoś ich.',
      'Jeśli poczujesz napięcie w dolnej części pleców zamiast w pośladkach, zmniejsz zakres.'
    ],
    en: [
      'Keep your head and neck neutral — do not lift them.',
      'If you feel tension in your lower back instead of glutes, reduce the range.'
    ]
  },

  contraindications: [],
  precautions: ['lower-back-pain'],

  progressionIds: [],
  regressionIds: [],
  alternativeIds: [],

  media: {
    thumbnailUrl:
      'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Butt_Lift_Bridge/0.jpg',
    mediaStatus: 'draft',
    source: 'free-exercise-db',
    license: 'public-domain'
  },

  tags: [
    'beginner-friendly',
    'home-friendly',
    'no-equipment',
    'no-jump',
    'low-impact',
    'isolation'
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
