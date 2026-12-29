import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import type { ExerciseFilterState } from '../types';

interface FilterChipsProps {
  filters: ExerciseFilterState;
  onToggle: (
    key: 'noEquipment' | 'homeFriendly' | 'noJump' | 'beginnerFriendly'
  ) => void;
  onClearAll: () => void;
}

const FILTERS: {
  key: keyof Pick<
    ExerciseFilterState,
    'noEquipment' | 'homeFriendly' | 'noJump' | 'beginnerFriendly'
  >;
  labelKey: string;
}[] = [
  { key: 'beginnerFriendly', labelKey: 'exercises.filters.beginnerFriendly' },
  { key: 'noEquipment', labelKey: 'exercises.filters.noEquipment' },
  { key: 'homeFriendly', labelKey: 'exercises.filters.homeFriendly' },
  { key: 'noJump', labelKey: 'exercises.filters.noJump' }
];

export function FilterChips({
  filters,
  onToggle,
  onClearAll
}: FilterChipsProps) {
  const { t } = useTranslation();

  const activeCount =
    (filters.noEquipment ? 1 : 0) +
    (filters.homeFriendly ? 1 : 0) +
    (filters.noJump ? 1 : 0) +
    (filters.beginnerFriendly ? 1 : 0);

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
