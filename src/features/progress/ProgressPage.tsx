import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';

export function ProgressPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('progress.title')}
        </h1>
        <p className="text-muted mt-1">{t('progress.subtitle')}</p>
      </div>

      <Card>
        <h2 className="font-display text-lg font-bold">
          {t('progress.placeholderTitle')}
        </h2>
        <p className="text-sm text-muted mt-2">
          {t('progress.placeholderBody')}
        </p>
      </Card>
    </div>
  );
}
