import { useTranslation } from 'react-i18next';
import { OptionChip } from '../components/OptionChip';
import { OptionCard } from '../components/OptionCard';
import {
  DAY_OPTIONS,
  DURATION_OPTIONS,
  TIME_OF_DAY_OPTIONS,
  type DayOfWeek,
  type Duration,
  type OnboardingData,
  type PreferredTime
} from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function TimeStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  function toggleDay(day: DayOfWeek) {
    const has = draft.preferredDays.includes(day);
    update({
      preferredDays: has
        ? draft.preferredDays.filter((d) => d !== day)
        : [...draft.preferredDays, day].sort((a, b) => a - b)
    });
  }

  function setDuration(d: Duration) {
    update({ preferredDuration: d });
  }

  function setTimeOfDay(tm: PreferredTime) {
    update({ preferredTime: tm });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.time.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.time.subtitle')}
        </p>
      </div>

      {/* Dni */}
      <div>
        <p className="text-sm font-medium mb-2">
          {t('onboarding.time.daysLabel')}
        </p>
        <div className="flex flex-wrap gap-2">
          {DAY_OPTIONS.map((opt) => (
            <OptionChip
              key={opt.value}
              selected={draft.preferredDays.includes(opt.value)}
              onSelect={() => toggleDay(opt.value)}
              label={t(opt.labelKey)}
            />
          ))}
        </div>
        <p className="text-xs text-muted mt-2">
          {t('onboarding.time.daysHint')}
        </p>
      </div>

      {/* Czas trwania */}
      <div>
        <p className="text-sm font-medium mb-2">
          {t('onboarding.time.durationLabel')}
        </p>
        <div className="grid grid-cols-5 gap-2">
          {DURATION_OPTIONS.map((opt) => {
            const active = draft.preferredDuration === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setDuration(opt.value)}
                className={`px-2 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                {opt.value}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-muted mt-2">
          {t('onboarding.time.durationHint')}
        </p>
      </div>

      {/* Pora dnia */}
      <div>
        <p className="text-sm font-medium mb-2">
          {t('onboarding.time.timeOfDayLabel')}
        </p>
        <div className="space-y-2">
          {TIME_OF_DAY_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.value}
              selected={draft.preferredTime === opt.value}
              onSelect={() => setTimeOfDay(opt.value)}
              title={t(opt.labelKey)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
