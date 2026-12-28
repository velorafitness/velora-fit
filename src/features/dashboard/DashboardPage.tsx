import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';

function greetingKey(): string {
  const h = new Date().getHours();
  if (h < 12) return 'dashboard.greetingMorning';
  if (h < 18) return 'dashboard.greetingDay';
  return 'dashboard.greetingEvening';
}

export function DashboardPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm text-muted">{t(greetingKey())} 👋</p>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight mt-1">
          {t('dashboard.headline')}
        </h1>
        <p className="text-muted mt-1">{t('dashboard.subline')}</p>
      </div>

      <Card>
        <h2 className="font-display text-lg font-bold">
          {t('dashboard.placeholderTitle')}
        </h2>
        <p className="text-sm text-muted mt-2">
          {t('dashboard.placeholderBody')}
        </p>
      </Card>
    </div>
  );
}
