import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/features/auth/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';

function greetingKey(): string {
  const h = new Date().getHours();
  if (h < 12) return 'dashboard.greetingMorning';
  if (h < 18) return 'dashboard.greetingDay';
  return 'dashboard.greetingEvening';
}

export function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { profile } = useUserProfile(user?.uid);

  const displayName =
    profile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    '';

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <p className="text-sm text-muted">
          {t(greetingKey())}
          {displayName ? `, ${displayName}` : ''} 👋
        </p>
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
