import type { ExerciseCategory, EquipmentType } from '../types';

export interface CatalogExercise {
  id: string;
  slug: string;
  namePl: string;
  nameEn: string;
  category: ExerciseCategory;
  equipment: EquipmentType[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  videoUrl?: string;
  posterUrl?: string;
}

// ─── Sources ─────────────────────────────────────────────────────
// webmatehq/free-exercise-3d (CC0)
const WM = 'https://cdn.jsdelivr.net/gh/webmatehq/free-exercise-3d@main/out';
// alejacre/open-exercise-animations (CC0)
const AJ = 'https://cdn.jsdelivr.net/gh/alejacre/open-exercise-animations@main/media';
// yuhonas/free-exercise-db (public domain) — zdjęcia
const YD = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises';
// SportsReflector Open Gym Animations (CC BY 4.0)
// Wymagana atrybucja: "3D Exercise Animations by SportsReflector (sportsreflector.com) -- CC BY 4.0"
const SR = 'https://cdn.jsdelivr.net/gh/benjaminpires/sportsreflector-open-gym-animations@main';

function wm(id: string) {
  return { videoUrl: `${WM}/${id}.mp4`, posterUrl: `${WM}/${id}.webp` };
}
function aj(id: string) {
  return { videoUrl: `${AJ}/${id}.mp4`, posterUrl: `${AJ}/${id}.jpg` };
}
function yd(id: string) {
  return { posterUrl: `${YD}/${id}/0.jpg` };
}
function sr(id: string) {
  return {
    videoUrl: `${SR}/videos/${id}.mp4`,
    posterUrl: `${SR}/posters/${id}.jpg`
  };
}

export const CATALOG_50: CatalogExercise[] = [
  // ─── Nogi ───────────────────────────────────────────────────────
  {
    id: 'bodyweight-squat',
    slug: 'bodyweight-squat',
    namePl: 'Przysiad z masą własnego ciała',
    nameEn: 'Bodyweight squat',
    category: 'legs',
    equipment: [],
    difficulty: 2,
    ...wm('bodyweight-squat')
  },
  {
    id: 'barbell-back-squat',
    slug: 'barbell-back-squat',
    namePl: 'Przysiad ze sztangą na plecach',
    nameEn: 'Barbell back squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...wm('barbell-back-squat')
  },
  {
    id: 'barbell-front-squat',
    slug: 'barbell-front-squat',
    namePl: 'Przysiad przedni ze sztangą',
    nameEn: 'Barbell front squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...wm('barbell-front-squat')
  },
  {
    id: 'zercher-squat',
    slug: 'zercher-squat',
    namePl: 'Przysiad Zercher',
    nameEn: 'Zercher squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...wm('zercher-squat')
  },
  {
    id: 'dumbbell-goblet-squat',
    slug: 'dumbbell-goblet-squat',
    namePl: 'Przysiad goblet z hantlem',
    nameEn: 'Dumbbell goblet squat',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...aj('dumbbell-goblet-squat')
  },
  {
    id: 'dumbbell-sumo-squat',
    slug: 'dumbbell-sumo-squat',
    namePl: 'Przysiad sumo z hantlem',
    nameEn: 'Dumbbell sumo squat',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...aj('dumbbell-sumo-squat')
  },
  {
    id: 'dumbbell-forward-lunge',
    slug: 'dumbbell-forward-lunge',
    namePl: 'Wykrok z hantlami',
    nameEn: 'Dumbbell forward lunge',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...wm('dumbbell-forward-lunge')
  },
  {
    id: 'lateral-lunge',
    slug: 'lateral-lunge',
    namePl: 'Wykrok boczny',
    nameEn: 'Lateral lunge',
    category: 'legs',
    equipment: [],
    difficulty: 2,
    ...aj('lateral-lunge')
  },
  {
    id: 'dumbbell-bulgarian-split-squat',
    slug: 'dumbbell-bulgarian-split-squat',
    namePl: 'Przysiad bułgarski z hantlami',
    nameEn: 'Dumbbell Bulgarian split squat',
    category: 'legs',
    equipment: ['dumbbells', 'bench'],
    difficulty: 3,
    ...wm('dumbbell-bulgarian-split-squat')
  },
  {
    id: 'leg-press',
    slug: 'leg-press',
    namePl: 'Prasa na nogi',
    nameEn: 'Leg press',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 2,
    ...wm('leg-press')
  },
  {
    id: 'leg-extension',
    slug: 'leg-extension',
    namePl: 'Prostowanie nóg na maszynie',
    nameEn: 'Leg extension',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 1,
    ...wm('leg-extension')
  },
  {
    id: 'lying-leg-curl',
    slug: 'lying-leg-curl',
    namePl: 'Zginanie nóg na maszynie',
    nameEn: 'Lying leg curl',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 1,
    ...wm('lying-leg-curl')
  },
  {
    id: 'standing-dumbbell-calf-raise',
    slug: 'standing-dumbbell-calf-raise',
    namePl: 'Wspięcia na palce z hantlami',
    nameEn: 'Standing dumbbell calf raise',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...wm('standing-dumbbell-calf-raise')
  },
  {
    id: 'wall-sit',
    slug: 'wall-sit',
    namePl: 'Deska przy ścianie',
    nameEn: 'Wall sit',
    category: 'legs',
    equipment: [],
    difficulty: 1,
    ...aj('wall-sit')
  },

  // ─── Pośladki ───────────────────────────────────────────────────
  {
    id: 'glute-bridge',
    slug: 'glute-bridge',
    namePl: 'Most biodrowy',
    nameEn: 'Glute bridge',
    category: 'glutes',
    equipment: [],
    difficulty: 1,
    ...wm('glute-bridge')
  },
  {
    id: 'barbell-hip-thrust',
    slug: 'barbell-hip-thrust',
    namePl: 'Hip thrust ze sztangą',
    nameEn: 'Barbell hip thrust',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('barbell-hip-thrust')
  },
  {
    id: 'barbell-deadlift',
    slug: 'barbell-deadlift',
    namePl: 'Martwy ciąg',
    nameEn: 'Barbell deadlift',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 4,
    ...wm('barbell-deadlift')
  },
  {
    id: 'barbell-romanian-deadlift',
    slug: 'barbell-romanian-deadlift',
    namePl: 'Rumuński martwy ciąg',
    nameEn: 'Barbell Romanian deadlift',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('barbell-romanian-deadlift')
  },
  {
    id: 'dumbbell-stiff-leg-deadlift',
    slug: 'dumbbell-stiff-leg-deadlift',
    namePl: 'Martwy ciąg na prostych nogach z hantlami',
    nameEn: 'Dumbbell stiff-leg deadlift',
    category: 'glutes',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...wm('dumbbell-stiff-leg-deadlift')
  },
  {
    id: 'single-leg-romanian-deadlift',
    slug: 'single-leg-romanian-deadlift',
    namePl: 'Rumuński martwy ciąg jedną nogą',
    nameEn: 'Single-leg Romanian deadlift',
    category: 'glutes',
    equipment: [],
    difficulty: 3,
    ...aj('single-leg-romanian-deadlift')
  },
  {
    id: 'barbell-good-morning',
    slug: 'barbell-good-morning',
    namePl: 'Dzień dobry ze sztangą',
    nameEn: 'Barbell good morning',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 3,
    ...aj('barbell-good-morning')
  },

  // ─── Klatka piersiowa ───────────────────────────────────────────
  {
    id: 'push-up',
    slug: 'push-up',
    namePl: 'Pompka',
    nameEn: 'Push-up',
    category: 'chest',
    equipment: [],
    difficulty: 2,
    ...wm('push-up')
  },
  {
    id: 'barbell-bench-press',
    slug: 'barbell-bench-press',
    namePl: 'Wyciskanie sztangi na ławce',
    nameEn: 'Barbell bench press',
    category: 'chest',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('barbell-bench-press')
  },
  {
    id: 'dumbbell-bench-press',
    slug: 'dumbbell-bench-press',
    namePl: 'Wyciskanie hantli na ławce',
    nameEn: 'Dumbbell bench press',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...wm('dumbbell-bench-press')
  },
  {
    id: 'incline-dumbbell-press',
    slug: 'incline-dumbbell-press',
    namePl: 'Wyciskanie hantli na skosie',
    nameEn: 'Incline dumbbell press',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 3,
    ...wm('incline-dumbbell-press')
  },
  {
    id: 'dumbbell-fly',
    slug: 'dumbbell-fly',
    namePl: 'Rozpiętki z hantlami',
    nameEn: 'Dumbbell fly',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...wm('dumbbell-fly')
  },

  // ─── Plecy ──────────────────────────────────────────────────────
  {
    id: 'pull-up',
    slug: 'pull-up',
    namePl: 'Podciąganie na drążku',
    nameEn: 'Pull-up',
    category: 'back',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...wm('pull-up')
  },
  {
    id: 'chin-up',
    slug: 'chin-up',
    namePl: 'Podciąganie podchwytem',
    nameEn: 'Chin-up',
    category: 'back',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...wm('chin-up')
  },
  {
    id: 'bent-over-barbell-row',
    slug: 'bent-over-barbell-row',
    namePl: 'Wiosłowanie sztangą w opadzie',
    nameEn: 'Bent-over barbell row',
    category: 'back',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('bent-over-barbell-row')
  },
  {
    id: 'seated-cable-row',
    slug: 'seated-cable-row',
    namePl: 'Wiosłowanie na wyciągu',
    nameEn: 'Seated cable row',
    category: 'back',
    equipment: ['machines'],
    difficulty: 2,
    ...wm('seated-cable-row')
  },
  {
    id: 'one-arm-dumbbell-row',
    slug: 'one-arm-dumbbell-row',
    namePl: 'Wiosłowanie hantlem jedną ręką',
    nameEn: 'One-arm dumbbell row',
    category: 'back',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...wm('one-arm-dumbbell-row')
  },
  {
    id: 'wide-grip-lat-pulldown',
    slug: 'wide-grip-lat-pulldown',
    namePl: 'Ściąganie drążka szerokim chwytem',
    nameEn: 'Wide-grip lat pulldown',
    category: 'back',
    equipment: ['machines'],
    difficulty: 2,
    ...wm('wide-grip-lat-pulldown')
  },
  {
    id: 'face-pull',
    slug: 'face-pull',
    namePl: 'Face pull na wyciągu',
    nameEn: 'Face pull',
    category: 'back',
    equipment: ['machines'],
    difficulty: 2,
    ...wm('face-pull')
  },

  // ─── Barki ──────────────────────────────────────────────────────
  {
    id: 'seated-dumbbell-shoulder-press',
    slug: 'seated-dumbbell-shoulder-press',
    namePl: 'Wyciskanie hantli nad głowę (siedząc)',
    nameEn: 'Seated dumbbell shoulder press',
    category: 'shoulders',
    equipment: ['dumbbells', 'bench'],
    difficulty: 3,
    ...wm('seated-dumbbell-shoulder-press')
  },
  {
    id: 'standing-military-press',
    slug: 'standing-military-press',
    namePl: 'Wyciskanie wojskowe stojąc',
    nameEn: 'Standing military press',
    category: 'shoulders',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('standing-military-press')
  },
  {
    id: 'dumbbell-lateral-raise',
    slug: 'dumbbell-lateral-raise',
    namePl: 'Wznosy boczne hantli',
    nameEn: 'Dumbbell lateral raise',
    category: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...wm('dumbbell-lateral-raise')
  },
  {
    id: 'dumbbell-front-raise',
    slug: 'dumbbell-front-raise',
    namePl: 'Wznosy przednie hantli',
    nameEn: 'Dumbbell front raise',
    category: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...wm('dumbbell-front-raise')
  },
  {
    id: 'dumbbell-rear-delt-fly',
    slug: 'dumbbell-rear-delt-fly',
    namePl: 'Rozpiętki w opadzie (tylne barki)',
    nameEn: 'Dumbbell rear delt fly',
    category: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...aj('dumbbell-rear-delt-fly')
  },

  // ─── Ramiona ────────────────────────────────────────────────────
  {
    id: 'dumbbell-biceps-curl',
    slug: 'dumbbell-biceps-curl',
    namePl: 'Uginanie ramion z hantlami',
    nameEn: 'Dumbbell biceps curl',
    category: 'arms',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...wm('dumbbell-biceps-curl')
  },
  {
    id: 'barbell-curl',
    slug: 'barbell-curl',
    namePl: 'Uginanie ramion ze sztangą',
    nameEn: 'Barbell curl',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 2,
    ...wm('barbell-curl')
  },
  {
    id: 'hammer-curl',
    slug: 'hammer-curl',
    namePl: 'Uginanie młotkowe',
    nameEn: 'Hammer curl',
    category: 'arms',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...wm('hammer-curl')
  },
  {
    id: 'triceps-dip',
    slug: 'triceps-dip',
    namePl: 'Pompki na poręczach',
    nameEn: 'Triceps dip',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 3,
    ...wm('triceps-dip')
  },
  {
    id: 'triceps-pushdown',
    slug: 'triceps-pushdown',
    namePl: 'Prostowanie ramion na wyciągu',
    nameEn: 'Triceps pushdown',
    category: 'arms',
    equipment: ['machines'],
    difficulty: 1,
    ...wm('triceps-pushdown')
  },
  {
    id: 'skull-crusher',
    slug: 'skull-crusher',
    namePl: 'Skull crusher (francuskie wyciskanie)',
    nameEn: 'Skull crusher',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 2,
    ...wm('skull-crusher')
  },

  // ─── Core ───────────────────────────────────────────────────────
  {
    id: 'plank',
    slug: 'plank',
    namePl: 'Deska',
    nameEn: 'Plank',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...wm('plank')
  },
  {
    id: 'side-plank',
    slug: 'side-plank',
    namePl: 'Deska boczna',
    nameEn: 'Side plank',
    category: 'core',
    equipment: [],
    difficulty: 2,
    ...wm('side-plank')
  },
  {
    id: 'crunch',
    slug: 'crunch',
    namePl: 'Brzuszek',
    nameEn: 'Crunch',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...wm('crunch')
  },
  {
    id: 'hanging-leg-raise',
    slug: 'hanging-leg-raise',
    namePl: 'Unoszenie nóg w zwisie',
    nameEn: 'Hanging leg raise',
    category: 'core',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...wm('hanging-leg-raise')
  },
  {
    id: 'lying-leg-raise',
    slug: 'lying-leg-raise',
    namePl: 'Unoszenie nóg leżąc',
    nameEn: 'Lying leg raise',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...wm('lying-leg-raise')
  },
  {
    id: 'bird-dog',
    slug: 'bird-dog',
    namePl: 'Ptak-pies (stabilizacja)',
    nameEn: 'Bird dog',
    category: 'core',
    equipment: [],
    difficulty: 2,
    ...aj('bird-dog')
  },

  // ─── Całe ciało / kondycja ──────────────────────────────────────
  {
    id: 'kettlebell-swing',
    slug: 'kettlebell-swing',
    namePl: 'Swing z kettlebell',
    nameEn: 'Kettlebell swing',
    category: 'full-body',
    equipment: ['kettlebell'],
    difficulty: 3,
    ...yd('One-Arm_Kettlebell_Swings')
  },
  {
    id: 'burpee',
    slug: 'burpee',
    namePl: 'Burpee',
    nameEn: 'Burpee',
    category: 'full-body',
    equipment: [],
    difficulty: 3,
    ...sr('bw-burpee')
  },
  {
    id: 'mountain-climber',
    slug: 'mountain-climber',
    namePl: 'Wspinaczka w podporze',
    nameEn: 'Mountain climber',
    category: 'full-body',
    equipment: [],
    difficulty: 2,
    ...aj('mountain-climber')
  }
];
