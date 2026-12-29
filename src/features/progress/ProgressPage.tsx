import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/features/auth/AuthContext';
import { useSessions } from './hooks/useSessions';
import { StatsCards } from './components/StatsCards';
import { ActivityChart } from './components/ActivityChart';
import { SessionHistoryList } from './components/SessionHistoryList';
import { LoadingScreen } from '@/components/routing/LoadingScreen';

export function ProgressPage() {
  const { t } = useTranslation();
  const { user, authEnabled } = useAuth();
  const { sessions, loading, error } = useSessions(user?.uid);

  const stats = useMemo(() => {
    const totalSessions = sessions.length;
    const totalSeconds = sessions.reduce(
      (sum, s) => sum + s.durationSeconds,
      0
    );
    const totalXp = sessions.reduce((sum, s) => sum + s.awardedXp, 0);
    return { totalSessions, totalSeconds, totalXp };
  }, [sessions]);

  if (!authEnabled) {
    return (
      <div className="animate-fade-up">
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('progress.title')}
        </h1>
        <p className="text-muted mt-1">{t('progress.subtitle')}</p>
        <div className="mt-6 rounded-2xl bg-surface border border-border p-10 text-center">
          <p className="text-sm text-muted">{t('auth.demo.body')}</p>
        </div>
      </div>
    );
  }

  if (loading) return <LoadingScreen />;

  if (error) {
    return (
      <div className="animate-fade-up">
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('progress.title')}
        </h1>
        <p className="text-muted mt-1">{t('progress.subtitle')}</p>
        <div
          role="alert"
          className="mt-6 rounded-xl bg-red-500/10 border border-red-500/30 p-4 text-sm text-red-400"
        >
          {t('progress.errors.loadFailed')}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('progress.title')}
        </h1>
        <p className="text-muted mt-1">{t('progress.subtitle')}</p>
      </div>

      <StatsCards
        totalSessions={stats.totalSessions}
        totalSeconds={stats.totalSeconds}
        totalXp={stats.totalXp}
      />

      <ActivityChart sessions={sessions} />

      <SessionHistoryList sessions={sessions} />
    </div>
  );
}
