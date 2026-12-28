import { useTranslation } from 'react-i18next';
import type { OnboardingData, Units } from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function BasicInfoStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.basic.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.basic.subtitle')}
        </p>
      </div>

      {/* Jednostki */}
      <div>
        <p className="text-sm font-medium mb-2">
          {t('onboarding.basic.units')}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(['metric', 'imperial'] as Units[]).map((u) => {
            const active = draft.units === u;
            return (
              <button
                key={u}
                type="button"
                onClick={() => update({ units: u })}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                {t(u === 'metric' ? 'onboarding.basic.metric' : 'onboarding.basic.imperial')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Wiek */}
      <div>
        <label
          htmlFor="onb-age"
          className="block text-sm font-medium mb-1.5"
        >
          {t('onboarding.basic.age')}
        </label>
        <input
          id="onb-age"
          type="number"
          inputMode="numeric"
          min={13}
          max={100}
          value={draft.age}
          onChange={(e) => update({ age: e.target.value })}
          className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          placeholder={t('onboarding.basic.agePlaceholder')}
        />
      </div>

      {/* Wzrost / waga — tylko metryczne */}
      {draft.units === 'metric' && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="onb-height"
              className="block text-sm font-medium mb-1.5"
            >
              {t('onboarding.basic.height')}
            </label>
            <input
              id="onb-height"
              type="number"
              inputMode="decimal"
              value={draft.heightCm}
              onChange={(e) => update({ heightCm: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              placeholder="175"
            />
          </div>
          <div>
            <label
              htmlFor="onb-weight"
              className="block text-sm font-medium mb-1.5"
            >
              {t('onboarding.basic.weight')}
            </label>
            <input
              id="onb-weight"
              type="number"
              inputMode="decimal"
              value={draft.weightKg}
              onChange={(e) => update({ weightKg: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              placeholder="70"
            />
          </div>
        </div>
      )}

      {draft.units === 'imperial' && (
        <p className="text-xs text-muted">
          {t('onboarding.basic.imperialNote')}
        </p>
      )}

      <p className="text-xs text-muted leading-relaxed">
        {t('onboarding.basic.privacyNote')}
      </p>
    </div>
  );
}
