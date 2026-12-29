import { useTranslation } from 'react-i18next';
import type { SessionFeeling } from '../types';

interface FeelingPickerProps {
  value: SessionFeeling | undefined;
  onChange: (feeling: SessionFeeling) => void;
}

const FEELINGS: { value: SessionFeeling; emoji: string; labelKey: string }[] = [
  { value: 1, emoji: '😌', labelKey: 'sessions.feeling.comfortable' },
  { value: 2, emoji: '🙂', labelKey: 'sessions.feeling.fine' },
  { value: 3, emoji: '😮‍💨', labelKey: 'sessions.feeling.challenging' },
  { value: 4, emoji: '⏸', labelKey: 'sessions.feeling.stop' }
];

export function FeelingPicker({ value, onChange }: FeelingPickerProps) {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-2">
      {FEELINGS.map((f) => {
        const active = value === f.value;
        return (
          <button
            key={f.value}
            type="button"
            onClick={() => onChange(f.value)}
            aria-pressed={active}
            className={`flex flex-col items-center gap-1 py-3 px-2 rounded-xl border transition-colors ${
              active
                ? 'border-primary bg-primary/10'
                : 'border-border bg-surface hover:bg-surface-2'
            }`}
          >
            <span className="text-2xl" aria-hidden>
              {f.emoji}
            </span>
            <span
              className={`text-xs font-medium ${
                active ? 'text-primary' : 'text-muted'
              }`}
            >
              {t(f.labelKey)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
