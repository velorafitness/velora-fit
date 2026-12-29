import type { Exercise } from '../types';

export const deadBug: Exercise = {
  id: 'core-dead-bug',
  slug: 'dead-bug',

  name: {
    pl: 'Martwy robak',
    en: 'Dead Bug'
  },

  description: {
    pl: 'Ćwiczenie stabilizacji tułowia. Uczy kontroli ruchu kończyn przy nieruchomym tułowiu.',
    en: 'A core stability exercise. Teaches limb control with a stable torso.'
  },

  aliases: ['dead bug', 'martwy robak', 'deadbug'],

  category: 'core',
  movementPattern: 'core-anti-extension',
  secondaryPatterns: [],

  primaryMuscles: ['core-abs', 'core-stabilizers'],
  secondaryMuscles: ['core-obliques'],

  equipment: [],

  difficulty: 2,
  technicalDemand: 2,
  impactLevel: 'low',
  hasJump: false,
  unilateral: true,
  closedChain: false,
  fatigueLevel: 1,

  beginnerFriendly: true,
  homeFriendly: true,

  cues: {
    pl: [
      'Połóż się na plecach. Unieś ręce prosto w górę i ugnij kolana pod kątem 90°.',
      'Dociśnij dolną część pleców do podłogi.',
      'Powoli opuszczaj jedno ramię za głowę i przeciwną nogę w stronę podłogi.',
      'Wróć do pozycji wyjściowej i powtórz na drugą stronę.'
    ],
    en: [
      'Lie on your back. Raise your arms straight up and bend your knees to 90°.',
      'Press your lower back into the floor.',
      'Slowly lower one arm behind your head and the opposite leg toward the floor.',
      'Return to the starting position and repeat on the other side.'
    ]
  },

  commonMistakes: {
    pl: [
      'Dolna część pleców odrywa się od podłogi.',
      'Ruch wykonywany zbyt szybko.',
      'Wstrzymywanie oddechu.'
    ],
    en: [
      'Lower back lifting off the floor.',
      'Moving too quickly.',
      'Holding your breath.'
    ]
  },

  breathing: {
    pl: 'Wydech w trakcie opuszczania kończyn, wdech przy powrocie.',
    en: 'Exhale as you lower the limbs, inhale on the return.'
  },

  tempo: '3-0-2-0',

  safetyNotes: {
    pl: [
      'Jeśli dolna część pleców odrywa się od podłogi, zmniejsz zakres ruchu.',
      'Wykonuj ruch spokojnie, kontrolując oddech.'
    ],
    en: [
      'If your lower back lifts off the floor, reduce the range of motion.',
      'Move slowly, controlling your breath.'
    ]
  },

  contraindications: [],
  precautions: ['lower-back-pain'],

  progressionIds: [],
  regressionIds: [],
  alternativeIds: [],

  media: {
    thumbnailUrl:
      'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Dead_Bug/0.jpg',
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
    'core',
    'unilateral'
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
