import { useTranslation } from 'react-i18next';
import { OptionCard } from '../components/OptionCard';
import { GOAL_OPTIONS, type Goal, type OnboardingData } from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function GoalsStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  function toggle(goal: Goal) {
    const has = draft.goals.includes(goal);
    update({
      goals: has
        ? draft.goals.filter((g) => g !== goal)
        : [...draft.goals, goal]
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.goals.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.goals.subtitle')}
        </p>
      </div>

      <div className="space-y-2.5">
        {GOAL_OPTIONS.map((opt) => (
          <OptionCard
            key={opt.value}
            selected={draft.goals.includes(opt.value)}
            onSelect={() => toggle(opt.value)}
            title={t(opt.labelKey)}
            description={opt.descriptionKey ? t(opt.descriptionKey) : undefined}
            multiple
          />
        ))}
      </div>

      <p className="text-xs text-muted leading-relaxed">
        {t('onboarding.goals.note')}
      </p>
    </div>
  );
}
