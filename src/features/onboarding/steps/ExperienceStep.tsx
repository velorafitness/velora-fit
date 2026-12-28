import { useTranslation } from 'react-i18next';
import { OptionCard } from '../components/OptionCard';
import { EXPERIENCE_OPTIONS, type OnboardingData } from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function ExperienceStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.experience.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.experience.subtitle')}
        </p>
      </div>

      <div className="space-y-2.5">
        {EXPERIENCE_OPTIONS.map((opt) => (
          <OptionCard
            key={opt.value}
            selected={draft.experienceLevel === opt.value}
            onSelect={() => update({ experienceLevel: opt.value })}
            title={t(opt.labelKey)}
            description={opt.descriptionKey ? t(opt.descriptionKey) : undefined}
          />
        ))}
      </div>

      <p className="text-xs text-muted leading-relaxed">
        {t('onboarding.experience.note')}
      </p>
    </div>
  );
}
