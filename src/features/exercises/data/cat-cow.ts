import type { Exercise } from '../types';

export const catCow: Exercise = {
  id: 'mobility-cat-cow',
  slug: 'cat-cow',

  name: {
    pl: 'Kot-krowa',
    en: 'Cat-Cow'
  },

  description: {
    pl: 'Łagodna mobilizacja kręgosłupa. Pomaga rozluźnić plecy i biodra, wprowadza ruch w odcinku piersiowym i lędźwiowym.',
    en: 'A gentle spinal mobilization. Helps relax the back and hips, introduces movement into thoracic and lumbar segments.'
  },

  aliases: ['kot-krowa', 'cat cow', 'cat-cow', 'kot i krowa'],

  category: 'mobility',
  movementPattern: 'mobility',
  secondaryPatterns: [],

  primaryMuscles: ['lower-back'],
  secondaryMuscles: ['core-abs'],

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
      'Uklęknij na czworakach. Dłonie pod barkami, kolana pod biodrami.',
      'Wdech: unoś głowę, otwieraj klatkę piersiową, delikatnie wchodź w łuk (krowa).',
      'Wydech: zaokrąglaj plecy, podwijaj miednicę, opuszczaj głowę (kot).',
      'Wykonuj płynnie, w rytmie oddechu.'
    ],
    en: [
      'On hands and knees. Hands under shoulders, knees under hips.',
      'Inhale: lift your head, open your chest, gently arch (cow).',
      'Exhale: round your back, tuck your pelvis, lower your head (cat).',
      'Move smoothly, in rhythm with your breath.'
    ]
  },

  commonMistakes: {
    pl: [
      'Ruch zbyt szybki, bez połączenia z oddechem.',
      'Brak pełnego zakresu ruchu w odcinku piersiowym.',
      'Napinanie barków i karku.'
    ],
    en: [
      'Moving too quickly, without connecting to breath.',
      'Not moving through full range in the thoracic segment.',
      'Tensing the shoulders and neck.'
    ]
  },

  breathing: {
    pl: 'Wdech w krowę, wydech w kota.',
    en: 'Inhale into cow, exhale into cat.'
  },

  tempo: 'płynnie, w rytmie oddechu',

  safetyNotes: {
    pl: [
      'Bardzo łagodny ruch. Jeśli odczuwasz ból w jakimkolwiek odcinku kręgosłupa, przerwij i skonsultuj z fizjoterapeutą.',
      'Nie forsuj zakresu. Komfort jest ważniejszy niż zakres.'
    ],
    en: [
      'Very gentle movement. If you feel pain in any segment of the spine, stop and consult a physiotherapist.',
      'Do not force the range. Comfort matters more than range.'
    ]
  },

  contraindications: [],
  precautions: ['acute-back-pain', 'recent-spinal-injury'],

  progressionIds: [],
  regressionIds: [],
  alternativeIds: [],

  media: {
    thumbnailUrl:
      'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/Cat_Stretch/0.jpg',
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
    'mobility'
  ],

  estimatedDuration: 30,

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
