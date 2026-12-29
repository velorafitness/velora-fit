import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { getLevelName, getNextLevel } from '@/features/sessions/xp';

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

  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const nextLevel = getNextLevel(xp);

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

      {/* Progress card */}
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

      {/* Next level hint */}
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

      {/* Explore library CTA */}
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
        <Link
          to="/discover"
          className="relative block mt-5 w-full sm:w-auto sm:inline-block"
        >
          <Button className="w-full sm:w-auto">
            {t('dashboard.exploreLibrary.cta')}
            <ArrowRight size={16} />
          </Button>
        </Link>
      </Card>
    </div>
  );
}
