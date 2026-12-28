import { useTranslation } from 'react-i18next';
import { Pencil } from 'lucide-react';
import {
  DAY_OPTIONS,
  DURATION_OPTIONS,
  EQUIPMENT_OPTIONS,
  EXPERIENCE_OPTIONS,
  GOAL_OPTIONS,
  LOCATION_OPTIONS,
  TIME_OF_DAY_OPTIONS,
  type OnboardingData
} from '../types';

interface StepProps {
  draft: OnboardingData;
  jumpToStep: (step: number) => void;
}

function joinLabels(labels: string[], separator = ', '): string {
  return labels.filter(Boolean).join(separator) || '—';
}

function SummaryRow({
  label,
  value,
  onEdit
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  const { t } = useTranslation();
  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-border last:border-0">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-muted uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm text-text mt-0.5 break-words">{value}</p>
      </div>
      <button
        type="button"
        onClick={onEdit}
        aria-label={t('onboarding.summary.edit')}
        className="shrink-0 p-2 -m-2 rounded-lg text-muted hover:text-primary hover:bg-surface-2 transition-colors"
      >
        <Pencil size={16} />
      </button>
    </div>
  );
}

export function SummaryStep({ draft, jumpToStep }: StepProps) {
  const { t } = useTranslation();

  const experienceLabel = EXPERIENCE_OPTIONS.find(
    (o) => o.value === draft.experienceLevel
  )?.labelKey;
  const timeOfDayLabel = TIME_OF_DAY_OPTIONS.find(
    (o) => o.value === draft.preferredTime
  )?.labelKey;

  const goalsText = joinLabels(
    GOAL_OPTIONS.filter((o) => draft.goals.includes(o.value)).map((o) =>
      t(o.labelKey)
    )
  );

  const locationsText = joinLabels(
    LOCATION_OPTIONS.filter((o) =>
      draft.workoutLocations.includes(o.value)
    ).map((o) => t(o.labelKey))
  );

  const equipmentText = joinLabels(
    EQUIPMENT_OPTIONS.filter((o) => draft.equipment.includes(o.value)).map(
      (o) => t(o.labelKey)
    )
  );

  const daysText = joinLabels(
    DAY_OPTIONS.filter((o) => draft.preferredDays.includes(o.value)).map((o) =>
      t(o.labelKey)
    )
  );

  // Sprawdzenie czy duration jest w opcjach (żeby uniknąć wyświetlania nieznanej wartości)
  const durationOption = DURATION_OPTIONS.find(
    (o) => o.value === draft.preferredDuration
  );
  const durationText = durationOption
    ? `${durationOption.value} ${t('onboarding.time.minutesSuffix')}`
    : '—';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.summary.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.summary.subtitle')}
        </p>
      </div>

      <div className="rounded-2xl bg-surface border border-border px-4">
        <SummaryRow
          label={t('onboarding.experience.shortLabel')}
          value={experienceLabel ? t(experienceLabel) : '—'}
          onEdit={() => jumpToStep(1)}
        />
        <SummaryRow
          label={t('onboarding.goals.shortLabel')}
          value={goalsText}
          onEdit={() => jumpToStep(2)}
        />
        <SummaryRow
          label={t('onboarding.location.shortLabel')}
          value={locationsText}
          onEdit={() => jumpToStep(3)}
        />
        <SummaryRow
          label={t('onboarding.equipment.shortLabel')}
          value={equipmentText}
          onEdit={() => jumpToStep(4)}
        />
        <SummaryRow
          label={t('onboarding.time.shortLabel')}
          value={`${daysText} · ${durationText} · ${
            timeOfDayLabel ? t(timeOfDayLabel) : '—'
          }`}
          onEdit={() => jumpToStep(5)}
        />
        {draft.limitationsNote.trim() && (
          <SummaryRow
            label={t('onboarding.comfort.shortLabel')}
            value={draft.limitationsNote.trim()}
            onEdit={() => jumpToStep(6)}
          />
        )}
      </div>

      <div className="rounded-xl bg-success/10 border border-success/30 p-4">
        <p className="text-sm font-medium">{t('onboarding.summary.ready')}</p>
        <p className="text-xs text-muted mt-1 leading-relaxed">
          {t('onboarding.summary.readyHint')}
        </p>
      </div>
    </div>
  );
}
