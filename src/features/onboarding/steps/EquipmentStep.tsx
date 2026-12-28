import { useTranslation } from 'react-i18next';
import { OptionChip } from '../components/OptionChip';
import {
  EQUIPMENT_OPTIONS,
  type Equipment,
  type OnboardingData
} from '../types';

interface StepProps {
  draft: OnboardingData;
  update: (patch: Partial<OnboardingData>) => void;
}

export function EquipmentStep({ draft, update }: StepProps) {
  const { t } = useTranslation();

  function toggle(eq: Equipment) {
    const has = draft.equipment.includes(eq);
    if (eq === 'none') {
      // 'none' jest wyłączne — wybór 'none' czyści inne, wybór innego czyści 'none'
      update({ equipment: has ? [] : ['none'] });
      return;
    }
    // Jeśli było 'none', usuwamy je przy wyborze czegokolwiek innego
    const withoutNone = draft.equipment.filter((e) => e !== 'none');
    update({
      equipment: has
        ? withoutNone.filter((e) => e !== eq)
        : [...withoutNone, eq]
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight">
          {t('onboarding.equipment.title')}
        </h2>
        <p className="text-muted text-sm mt-1">
          {t('onboarding.equipment.subtitle')}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EQUIPMENT_OPTIONS.map((opt) => (
          <OptionChip
            key={opt.value}
            selected={draft.equipment.includes(opt.value)}
            onSelect={() => toggle(opt.value)}
            label={t(opt.labelKey)}
          />
        ))}
      </div>

      <p className="text-xs text-muted leading-relaxed">
        {t('onboarding.equipment.note')}
      </p>
    </div>
  );
}
