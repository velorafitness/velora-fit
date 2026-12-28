import { useTranslation } from 'react-i18next';
import { OptionCard } from '../components/OptionCard';
import {
  LOCATION_OPTIONS,
  type OnboardingData,
  type WorkoutLocation
} from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function LocationStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  function toggle(loc: WorkoutLocation) {
    const has = draft.workoutLocations.includes(loc);
    update({
      workoutLocations: has
        ? draft.workoutLocations.filter((l) => l !== loc)
        : [...draft.workoutLocations, loc]
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.location.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.location.subtitle')}
        </p>
      </div>

      <div className="space-y-2.5">
        {LOCATION_OPTIONS.map((opt) => (
          <OptionCard
            key={opt.value}
            selected={draft.workoutLocations.includes(opt.value)}
            onSelect={() => toggle(opt.value)}
            title={t(opt.labelKey)}
            description={opt.descriptionKey ? t(opt.descriptionKey) : undefined}
            multiple
          />
        ))}
      </div>
    </div>
  );
}
