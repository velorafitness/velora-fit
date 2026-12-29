import {
  Footprints,
  Circle,
  Heart,
  Move,
  ArrowUpFromLine,
  Dumbbell,
  Target,
  User,
  Wind,
  Activity,
  type LucideIcon
} from 'lucide-react';
import { getCategoryDef } from '../categories';
import type { ExerciseCategory } from '../types';

const ICON_MAP: Record<string, LucideIcon> = {
  Footprints,
  Circle,
  Heart,
  Move,
  ArrowUpFromLine,
  Dumbbell,
  Target,
  User,
  Wind,
  Activity
};

interface ExerciseIllustrationProps {
  category: ExerciseCategory;
  /** Rozmiar (kwadrat) — domyślnie 'md' (160px) */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-24 w-24',
  md: 'h-40 w-40',
  lg: 'h-64 w-64'
};

/**
 * Placeholder ilustracji ćwiczenia.
 *
 * Pokazuje gradient + ikonę kategorii jako wizualne wypełnienie do czasu
 * dostarczenia właściwych ilustracji (SVG/wideo).
 *
 * Nie próbuje odtwarzać ruchu — nie publikujemy niezweryfikowanych animacji.
 */
export function ExerciseIllustration({
  category,
  size = 'md',
  className = ''
}: ExerciseIllustrationProps) {
  const def = getCategoryDef(category);
  const Icon = ICON_MAP[def.icon] ?? Target;

  return (
    <div
      className={`${SIZE_MAP[size]} rounded-2xl bg-gradient-to-br from-primary/20 via-surface-2 to-primary/10 border border-border flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <Icon size={48} strokeWidth={1.5} className="text-primary/60" />
    </div>
  );
}
