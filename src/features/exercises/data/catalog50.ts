import type { ExerciseCategory, EquipmentType } from '../types';

export interface CatalogExercise {
  id: string;
  slug: string;
  namePl: string;
  nameEn: string;
  category: ExerciseCategory;
  equipment: EquipmentType[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  videoUrl: string;
  posterUrl: string;
}

const BASE = 'https://cdn.jsdelivr.net/gh/webmatehq/free-exercise-3d@main/out';

function media(id: string) {
  return {
    videoUrl: `${BASE}/${id}.mp4`,
    posterUrl: `${BASE}/${id}.webp`
  };
}

export const CATALOG_50: CatalogExercise[] = [
  // ─── Nogi (przysiady, wykroki, izolacja) ────────────────────────
  {
    id: 'bodyweight-squat',
    slug: 'bodyweight-squat',
    namePl: 'Przysiad z masą własnego ciała',
    nameEn: 'Bodyweight squat',
    category: 'legs',
    equipment: [],
    difficulty: 2,
    ...media('bodyweight-squat')
  },
  {
    id: 'barbell-back-squat',
    slug: 'barbell-back-squat',
    namePl: 'Przysiad ze sztangą na plecach',
    nameEn: 'Barbell back squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...media('barbell-back-squat')
  },
  {
    id: 'barbell-front-squat',
    slug: 'barbell-front-squat',
    namePl: 'Przysiad przedni ze sztangą',
    nameEn: 'Barbell front squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...media('barbell-front-squat')
  },
  {
    id: 'zercher-squat',
    slug: 'zercher-squat',
    namePl: 'Przysiad Zercher',
    nameEn: 'Zercher squat',
    category: 'legs',
    equipment: ['bench'],
    difficulty: 4,
    ...media('zercher-squat')
  },
  {
    id: 'dumbbell-goblet-squat',
    slug: 'dumbbell-goblet-squat',
    namePl: 'Przysiad goblet z hantlem',
    nameEn: 'Dumbbell goblet squat',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...media('dumbbell-goblet-squat')
  },
  {
    id: 'dumbbell-forward-lunge',
    slug: 'dumbbell-forward-lunge',
    namePl: 'Wykrok z hantlami',
    nameEn: 'Dumbbell forward lunge',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...media('dumbbell-forward-lunge')
  },
  {
    id: 'dumbbell-bulgarian-split-squat',
    slug: 'dumbbell-bulgarian-split-squat',
    namePl: 'Przysiad bułgarski z hantlami',
    nameEn: 'Dumbbell Bulgarian split squat',
    category: 'legs',
    equipment: ['dumbbells', 'bench'],
    difficulty: 3,
    ...media('dumbbell-bulgarian-split-squat')
  },
  {
    id: 'leg-press',
    slug: 'leg-press',
    namePl: 'Prasa na nogi',
    nameEn: 'Leg press',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 2,
    ...media('leg-press')
  },
  {
    id: 'leg-extension',
    slug: 'leg-extension',
    namePl: 'Prostowanie nóg na maszynie',
    nameEn: 'Leg extension',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 1,
    ...media('leg-extension')
  },
  {
    id: 'lying-leg-curl',
    slug: 'lying-leg-curl',
    namePl: 'Zginanie nóg na maszynie',
    nameEn: 'Lying leg curl',
    category: 'legs',
    equipment: ['machines'],
    difficulty: 1,
    ...media('lying-leg-curl')
  },
  {
    id: 'standing-dumbbell-calf-raise',
    slug: 'standing-dumbbell-calf-raise',
    namePl: 'Wspięcia na palce z hantlami',
    nameEn: 'Standing dumbbell calf raise',
    category: 'legs',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...media('standing-dumbbell-calf-raise')
  },

  // ─── Pośladki (zawias biodrowy) ─────────────────────────────────
  {
    id: 'glute-bridge',
    slug: 'glute-bridge',
    namePl: 'Most biodrowy',
    nameEn: 'Glute bridge',
    category: 'glutes',
    equipment: [],
    difficulty: 1,
    ...media('glute-bridge')
  },
  {
    id: 'barbell-hip-thrust',
    slug: 'barbell-hip-thrust',
    namePl: 'Hip thrust ze sztangą',
    nameEn: 'Barbell hip thrust',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 3,
    ...media('barbell-hip-thrust')
  },
  {
    id: 'barbell-deadlift',
    slug: 'barbell-deadlift',
    namePl: 'Martwy ciąg',
    nameEn: 'Barbell deadlift',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 4,
    ...media('barbell-deadlift')
  },
  {
    id: 'barbell-romanian-deadlift',
    slug: 'barbell-romanian-deadlift',
    namePl: 'Rumuński martwy ciąg',
    nameEn: 'Barbell Romanian deadlift',
    category: 'glutes',
    equipment: ['bench'],
    difficulty: 3,
    ...media('barbell-romanian-deadlift')
  },
  {
    id: 'dumbbell-stiff-leg-deadlift',
    slug: 'dumbbell-stiff-leg-deadlift',
    namePl: 'Martwy ciąg na prostych nogach z hantlami',
    nameEn: 'Dumbbell stiff-leg deadlift',
    category: 'glutes',
    equipment: ['dumbbells'],
    difficulty: 2,
    ...media('dumbbell-stiff-leg-deadlift')
  },

  // ─── Klatka piersiowa (wypychanie) ──────────────────────────────
  {
    id: 'push-up',
    slug: 'push-up',
    namePl: 'Pompka',
    nameEn: 'Push-up',
    category: 'chest',
    equipment: [],
    difficulty: 2,
    ...media('push-up')
  },
  {
    id: 'barbell-bench-press',
    slug: 'barbell-bench-press',
    namePl: 'Wyciskanie sztangi na ławce',
    nameEn: 'Barbell bench press',
    category: 'chest',
    equipment: ['bench'],
    difficulty: 3,
    ...media('barbell-bench-press')
  },
  {
    id: 'dumbbell-bench-press',
    slug: 'dumbbell-bench-press',
    namePl: 'Wyciskanie hantli na ławce',
    nameEn: 'Dumbbell bench press',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...media('dumbbell-bench-press')
  },
  {
    id: 'incline-dumbbell-press',
    slug: 'incline-dumbbell-press',
    namePl: 'Wyciskanie hantli na skosie',
    nameEn: 'Incline dumbbell press',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 3,
    ...media('incline-dumbbell-press')
  },
  {
    id: 'dumbbell-fly',
    slug: 'dumbbell-fly',
    namePl: 'Rozpiętki z hantlami',
    nameEn: 'Dumbbell fly',
    category: 'chest',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...media('dumbbell-fly')
  },

  // ─── Plecy (przyciąganie) ───────────────────────────────────────
  {
    id: 'pull-up',
    slug: 'pull-up',
    namePl: 'Podciąganie na drążku',
    nameEn: 'Pull-up',
    category: 'back',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...media('pull-up')
  },
  {
    id: 'chin-up',
    slug: 'chin-up',
    namePl: 'Podciąganie podchwytem',
    nameEn: 'Chin-up',
    category: 'back',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...media('chin-up')
  },
  {
    id: 'bent-over-barbell-row',
    slug: 'bent-over-barbell-row',
    namePl: 'Wiosłowanie sztangą w opadzie',
    nameEn: 'Bent-over barbell row',
    category: 'back',
    equipment: ['bench'],
    difficulty: 3,
    ...media('bent-over-barbell-row')
  },
  {
    id: 'seated-cable-row',
    slug: 'seated-cable-row',
    namePl: 'Wiosłowanie na wyciągu',
    nameEn: 'Seated cable row',
    category: 'back',
    equipment: ['machines'],
    difficulty: 2,
    ...media('seated-cable-row')
  },
  {
    id: 'one-arm-dumbbell-row',
    slug: 'one-arm-dumbbell-row',
    namePl: 'Wiosłowanie hantlem jedną ręką',
    nameEn: 'One-arm dumbbell row',
    category: 'back',
    equipment: ['dumbbells', 'bench'],
    difficulty: 2,
    ...media('one-arm-dumbbell-row')
  },
  {
    id: 'wide-grip-lat-pulldown',
    slug: 'wide-grip-lat-pulldown',
    namePl: 'Ściąganie drążka szerokim chwytem',
    nameEn: 'Wide-grip lat pulldown',
    category: 'back',
    equipment: ['machines'],
    difficulty: 2,
    ...media('wide-grip-lat-pulldown')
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
    ...media('seated-dumbbell-shoulder-press')
  },
  {
    id: 'standing-military-press',
    slug: 'standing-military-press',
    namePl: 'Wyciskanie wojskowe stojąc',
    nameEn: 'Standing military press',
    category: 'shoulders',
    equipment: ['bench'],
    difficulty: 3,
    ...media('standing-military-press')
  },
  {
    id: 'dumbbell-lateral-raise',
    slug: 'dumbbell-lateral-raise',
    namePl: 'Wznosy boczne hantli',
    nameEn: 'Dumbbell lateral raise',
    category: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...media('dumbbell-lateral-raise')
  },
  {
    id: 'dumbbell-front-raise',
    slug: 'dumbbell-front-raise',
    namePl: 'Wznosy przednie hantli',
    nameEn: 'Dumbbell front raise',
    category: 'shoulders',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...media('dumbbell-front-raise')
  },
  {
    id: 'face-pull',
    slug: 'face-pull',
    namePl: 'Face pull na wyciągu',
    nameEn: 'Face pull',
    category: 'shoulders',
    equipment: ['machines'],
    difficulty: 2,
    ...media('face-pull')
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
    ...media('dumbbell-biceps-curl')
  },
  {
    id: 'barbell-curl',
    slug: 'barbell-curl',
    namePl: 'Uginanie ramion ze sztangą',
    nameEn: 'Barbell curl',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 2,
    ...media('barbell-curl')
  },
  {
    id: 'hammer-curl',
    slug: 'hammer-curl',
    namePl: 'Uginanie młotkowe',
    nameEn: 'Hammer curl',
    category: 'arms',
    equipment: ['dumbbells'],
    difficulty: 1,
    ...media('hammer-curl')
  },
  {
    id: 'triceps-dip',
    slug: 'triceps-dip',
    namePl: 'Pompki na poręczach',
    nameEn: 'Triceps dip',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 3,
    ...media('triceps-dip')
  },
  {
    id: 'triceps-pushdown',
    slug: 'triceps-pushdown',
    namePl: 'Prostowanie ramion na wyciągu',
    nameEn: 'Triceps pushdown',
    category: 'arms',
    equipment: ['machines'],
    difficulty: 1,
    ...media('triceps-pushdown')
  },
  {
    id: 'skull-crusher',
    slug: 'skull-crusher',
    namePl: 'Skull crusher (francuskie wyciskanie)',
    nameEn: 'Skull crusher',
    category: 'arms',
    equipment: ['bench'],
    difficulty: 2,
    ...media('skull-crusher')
  },

  // ─── Core / stabilizacja ────────────────────────────────────────
  {
    id: 'plank',
    slug: 'plank',
    namePl: 'Deska',
    nameEn: 'Plank',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...media('plank')
  },
  {
    id: 'side-plank',
    slug: 'side-plank',
    namePl: 'Deska boczna',
    nameEn: 'Side plank',
    category: 'core',
    equipment: [],
    difficulty: 2,
    ...media('side-plank')
  },
  {
    id: 'crunch',
    slug: 'crunch',
    namePl: 'Brzuszek',
    nameEn: 'Crunch',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...media('crunch')
  },
  {
    id: 'hanging-leg-raise',
    slug: 'hanging-leg-raise',
    namePl: 'Unoszenie nóg w zwisie',
    nameEn: 'Hanging leg raise',
    category: 'core',
    equipment: ['pull-up-bar'],
    difficulty: 4,
    ...media('hanging-leg-raise')
  },
  {
    id: 'lying-leg-raise',
    slug: 'lying-leg-raise',
    namePl: 'Unoszenie nóg leżąc',
    nameEn: 'Lying leg raise',
    category: 'core',
    equipment: [],
    difficulty: 1,
    ...media('lying-leg-raise')
  },
  {
    id: 'mountain-climber',
    slug: 'mountain-climber',
    namePl: 'Wspinaczka w podporze',
    nameEn: 'Mountain climber',
    category: 'core',
    equipment: [],
    difficulty: 2,
    ...media('mountain-climber')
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
    ...media('kettlebell-swing')
  },
  {
    id: 'burpee',
    slug: 'burpee',
    namePl: 'Burpee',
    nameEn: 'Burpee',
    category: 'full-body',
    equipment: [],
    difficulty: 3,
    ...media('burpee')
  }
];
