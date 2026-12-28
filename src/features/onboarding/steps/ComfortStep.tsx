import { useTranslation } from 'react-i18next';
import type { OnboardingData } from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function ComfortStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.comfort.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.comfort.subtitle')}
        </p>
      </div>

      <div>
        <label
          htmlFor="onb-limitations"
          className="block text-sm font-medium mb-1.5"
        >
          {t('onboarding.comfort.label')}
        </label>
        <textarea
          id="onb-limitations"
          rows={4}
          maxLength={500}
          value={draft.limitationsNote}
          onChange={(e) => update({ limitationsNote: e.target.value })}
          className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 resize-none"
          placeholder={t('onboarding.comfort.placeholder')}
        />
        <p className="text-xs text-muted mt-1.5">
          {t('onboarding.comfort.hint')}
        </p>
      </div>

      <div className="rounded-xl bg-primary/5 border border-primary/20 p-4 space-y-2">
        <p className="text-sm font-medium">{t('onboarding.comfort.disclaimerTitle')}</p>
        <p className="text-xs text-muted leading-relaxed">
          {t('onboarding.comfort.disclaimerBody')}
        </p>
      </div>
    </div>
  );
}
