import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles, Clock, RefreshCw } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useSessions } from '@/features/progress/hooks/useSessions';
import { getLevelName, getNextLevel } from '@/features/sessions/xp';
import { CATALOG_50 } from '@/features/exercises/data/catalog50';
import { getPlanById } from '@/features/plans/data';

const EXERCISE_MAP = new Map(CATALOG_50.map((e) => [e.id, e]));

function greetingKey(): string {
  const h = new Date().getHours();
  if (h < 12) return 'dashboard.greetingMorning';
  if (h < 18) return 'dashboard.greetingDay';
  return 'dashboard.greetingEvening';
}

function timeAgo(
  date: Date,
  t: (key: string, opts?: Record<string, unknown>) => string
): string {
  const diffMs = Date.now() - date.getTime();
  const minutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(diffMs / 3600000);
  const days = Math.floor(diffMs / 86400000);

  if (minutes < 1) return t('dashboard.lastSession.justNow');
  if (minutes < 60)
    return t('dashboard.lastSession.minutesAgo', { n: minutes });
  if (hours < 24) return t('dashboard.lastSession.hoursAgo', { n: hours });
  return t('dashboard.lastSession.daysAgo', { n: days });
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { profile } = useUserProfile(user?.uid);
  const { sessions } = useSessions(user?.uid);

  const displayName =
    profile?.displayName ||
    user?.displayName ||
    user?.email?.split('@')[0] ||
    '';

  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const nextLevel = getNextLevel(xp);

  const lastSession = sessions[0];
  const lastPlan = lastSession?.planId
    ? getPlanById(lastSession.planId)
    : undefined;
  const lastTitle = lastPlan
    ? lastPlan.name.pl
    : lastSession && lastSession.exercises.length === 1
      ? EXERCISE_MAP.get(lastSession.exercises[0].exerciseId)?.namePl ?? '—'
      : lastSession
        ? t('progress.history.multiExercise', {
            count: lastSession.exercises.length
          })
        : '';

  let repeatHref: string | null = null;
  if (lastSession) {
    if (lastSession.type === 'single-exercise' && lastSession.exercises[0]) {
      repeatHref = `/workouts/session/${lastSession.exercises[0].exerciseId}`;
    } else if (lastSession.planId) {
      repeatHref = `/workouts/plan-session/${lastSession.planId}`;
    }
  }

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

      {profile && (
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {t('dashboard.xp')}
            </p>
            <p className="font-display text-3xl font-extrabold text-primary tabular-nums mt-1">
              {xp}
            </p>
          </Card>
          <Card className="text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {t('dashboard.level')}
            </p>
            <p className="font-display text-xl font-extrabold tabular-nums mt-1">
              {level}
            </p>
            <p className="text-xs text-primary mt-0.5 font-medium">
              {getLevelName(level)}
            </p>
          </Card>
        </div>
      )}

      {profile && nextLevel && (
        <Card className="flex items-center gap-3">
          <Sparkles size={18} className="text-primary shrink-0" aria-hidden />
          <p className="text-sm text-muted">
            {t('dashboard.nextLevel', {
              xp: nextLevel.minXp - xp,
              name: nextLevel.name
            })}
          </p>
        </Card>
      )}

      {lastSession && (
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t('dashboard.lastSession.title')}
          </p>
          <div className="flex items-start justify-between gap-3 mt-2">
            <div className="min-w-0">
              <h2 className="font-display text-xl font-bold truncate">
                {lastTitle}
              </h2>
              <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-muted">
                <span>{timeAgo(lastSession.completedAt.toDate(), t)}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={11} />
                  {formatTime(lastSession.durationSeconds)}
                </span>
                <span>·</span>
                <span className="text-primary font-medium">
                  +{lastSession.awardedXp} XP
                </span>
              </div>
            </div>
            {repeatHref && (
              <Link to={repeatHref} className="shrink-0">
                <Button variant="outline" size="sm">
                  <RefreshCw size={14} />
                  {t('dashboard.lastSession.tryAgain')}
                </Button>
              </Link>
            )}
          </div>
        </Card>
      )}

      {!lastSession && profile && (
        <Card className="text-center py-6">
          <p className="text-sm text-muted">
            {t('dashboard.lastSession.noSessions')}
          </p>
        </Card>
      )}

      <Card className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-56 w-56 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgb(var(--c-primary) / 0.35), transparent 70%)'
          }}
        />
        <p className="relative text-xs font-semibold uppercase tracking-wider text-primary">
          {t('dashboard.exploreLibrary.eyebrow')}
        </p>
        <h2 className="relative font-display text-2xl font-bold mt-2">
          {t('dashboard.exploreLibrary.title')}
        </h2>
        <p className="relative text-sm text-muted mt-2">
          {t('dashboard.exploreLibrary.body')}
        </p>
        <div className="relative flex flex-wrap gap-2 mt-5">
          <Link to="/workouts">
            <Button>
              {t('dashboard.exploreLibrary.cta')}
              <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/discover">
            <Button variant="outline">
              {t('dashboard.exploreLibrary.libraryCta')}
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
