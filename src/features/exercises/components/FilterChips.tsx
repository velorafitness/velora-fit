import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import type { ExerciseFilterState } from '../types';

type FilterKey =
  | 'noEquipment'
  | 'homeFriendly'
  | 'noJump'
  | 'beginnerFriendly'
  | 'favoritesOnly'
  | 'recentOnly';

interface FilterChipsProps {
  filters: ExerciseFilterState;
  onToggle: (key: FilterKey) => void;
  onClearAll: () => void;
}

const FILTERS: { key: FilterKey; labelKey: string }[] = [
  { key: 'beginnerFriendly', labelKey: 'exercises.filters.beginnerFriendly' },
  { key: 'noEquipment', labelKey: 'exercises.filters.noEquipment' },
  { key: 'homeFriendly', labelKey: 'exercises.filters.homeFriendly' },
  { key: 'noJump', labelKey: 'exercises.filters.noJump' },
  { key: 'favoritesOnly', labelKey: 'exercises.filters.favorites' },
  { key: 'recentOnly', labelKey: 'exercises.filters.recent' }
];

export function FilterChips({
  filters,
  onToggle,
  onClearAll
}: FilterChipsProps) {
  const { t } = useTranslation();

  const activeCount = FILTERS.filter((f) => filters[f.key]).length;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {FILTERS.map((f) => {
        const active = filters[f.key];
        return (
          <button
            key={f.key}
            type="button"
            onClick={() => onToggle(f.key)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              active
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-border text-muted hover:text-text hover:bg-surface-2'
            }`}
          >
            {active && <Check size={12} strokeWidth={3} />}
            {t(f.labelKey)}
          </button>
        );
      })}

      {activeCount > 0 && (
        <button
          type="button"
          onClick={onClearAll}
          className="ml-1 text-xs text-primary hover:underline"
        >
          {t('exercises.filters.clear')}
        </button>
      )}
    </div>
  );
}
