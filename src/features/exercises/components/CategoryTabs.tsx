import { useTranslation } from 'react-i18next';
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
  Layers,
  type LucideIcon
} from 'lucide-react';
import { CATEGORIES } from '../categories';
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

interface CategoryTabsProps {
  active: ExerciseCategory | 'all';
  onChange: (category: ExerciseCategory | 'all') => void;
}

/**
 * Poziomo przewijalna lista kafelków kategorii.
 * Zawiera "Wszystkie" na początku, potem 10 kategorii z ikonami.
 */
export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  const { t } = useTranslation();

  return (
    <div
      className="-mx-4 md:mx-0 overflow-x-auto"
      role="tablist"
      aria-label={t('exercises.categories.label')}
    >
      <div className="flex gap-2 px-4 md:px-0 pb-1 min-w-max">
        {/* Wszystkie */}
        <button
          type="button"
          role="tab"
          aria-selected={active === 'all'}
          onClick={() => onChange('all')}
          className={`shrink-0 inline-flex flex-col items-center gap-1.5 rounded-2xl border px-4 py-3 min-w-[88px] transition-colors ${
            active === 'all'
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-surface text-muted hover:text-text hover:bg-surface-2'
          }`}
        >
          <Layers size={20} strokeWidth={2.2} />
          <span className="text-xs font-medium">
            {t('exercises.categories.all')}
          </span>
        </button>

        {/* Kategorie */}
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.icon] ?? Target;
          const isActive = active === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(cat.id)}
              className={`shrink-0 inline-flex flex-col items-center gap-1.5 rounded-2xl border px-4 py-3 min-w-[88px] transition-colors ${
                isActive
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border bg-surface text-muted hover:text-text hover:bg-surface-2'
              }`}
            >
              <Icon size={20} strokeWidth={2.2} />
              <span className="text-xs font-medium whitespace-nowrap">
                {t(cat.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
