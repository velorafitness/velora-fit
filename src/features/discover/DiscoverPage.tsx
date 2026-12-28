import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';

export function DiscoverPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('discover.title')}
        </h1>
        <p className="text-muted mt-1">{t('discover.subtitle')}</p>
      </div>

      <Card>
        <h2 className="font-display text-lg font-bold">
          {t('discover.placeholderTitle')}
        </h2>
        <p className="text-sm text-muted mt-2">
          {t('discover.placeholderBody')}
        </p>
      </Card>
    </div>
  );
}
