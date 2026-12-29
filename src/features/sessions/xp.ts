export interface LevelDef {
  level: number;
  name: string;
  minXp: number;
}

export const LEVELS: LevelDef[] = [
  { level: 1, name: 'Start', minXp: 0 },
  { level: 2, name: 'Rytm', minXp: 100 },
  { level: 3, name: 'Fundament', minXp: 300 },
  { level: 4, name: 'Konsekwencja', minXp: 650 },
  { level: 5, name: 'Rozwój', minXp: 1200 },
  { level: 6, name: 'Doświadczenie', minXp: 2000 },
  { level: 7, name: 'Zaangażowanie', minXp: 3500 },
  { level: 8, name: 'Mistrz własnego tempa', minXp: 5500 }
];

export function computeLevel(xp: number): number {
  let level = 1;
  for (const def of LEVELS) {
    if (xp >= def.minXp) level = def.level;
    else break;
  }
  return level;
}

export function getLevelName(level: number): string {
  return LEVELS.find((l) => l.level === level)?.name ?? 'Start';
}

export function getNextLevel(xp: number): LevelDef | null {
  for (const def of LEVELS) {
    if (xp < def.minXp) return def;
  }
  return null;
}
