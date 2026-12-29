import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { RefreshCw, Clock, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CATALOG_50 } from '@/features/exercises/data/catalog50';
import { getPlanById } from '@/features/plans/data';
import type { NormalizedSession } from '../hooks/useSessions';
import type { SessionFeeling } from '@/features/sessions/types';

interface SessionHistoryListProps {
  sessions: NormalizedSession[];
}

const EXERCISE_MAP = new Map(CATALOG_50.map((e) => [e.id, e]));

const FEELING_EMOJI: Record<SessionFeeling, string> = {
  1: '😌',
  2: '🙂',
  3: '😮‍💨',
  4: '⏸'
};

function formatDate(date: Date, locale: string): string {
  return date.toLocaleDateString(locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}

export function SessionHistoryList({ sessions }: SessionHistoryListProps) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'en' ? 'en-US' : 'pl-PL';

  if (sessions.length === 0) {
    return (
      <Card className="text-center py-10">
        <p className="font-display font-bold text-lg mb-1">
          {t('progress.history.empty')}
        </p>
        <Link to="/workouts" className="inline-block mt-3">
          <Button>{t('progress.history.emptyCta')}</Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      <h2 className="font-display text-lg font-bold">
        {t('progress.history.title')}
      </h2>
      <div className="space-y-2">
        {sessions.map((s) => {
          const plan = s.planId ? getPlanById(s.planId) : undefined;
          const firstEx = s.exercises[0];
          const firstExName = firstEx
            ? EXERCISE_MAP.get(firstEx.exerciseId)?.namePl ?? firstEx.exerciseId
            : '—';

          const title = plan
            ? plan.name.pl
            : s.exercises.length === 1
              ? firstExName
              : t('progress.history.multiExercise', {
                  count: s.exercises.length
                });

          const date = s.completedAt.toDate();
          const dateLabel = formatDate(date, locale);

          let repeatHref: string | null = null;
          let repeatLabel = t('progress.history.tryAgain');
          if (s.type === 'single-exercise' && s.exercises[0]) {
            repeatHref = `/workouts/session/${s.exercises[0].exerciseId}`;
          } else if (s.planId) {
            repeatHref = `/workouts/plan-session/${s.planId}`;
            repeatLabel = t('progress.history.repeatPlan');
          }

          return (
            <Card key={s.id} className="flex items-center gap-3 py-3 px-4">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{title}</p>
                <div className="flex items-center flex-wrap gap-2 mt-0.5 text-xs text-muted">
                  <span>{dateLabel}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} />
                    {formatTime(s.durationSeconds)}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 text-primary">
                    <Sparkles size={11} />+{s.awardedXp} XP
                  </span>
                  {s.feeling && (
                    <>
                      <span>·</span>
                      <span>{FEELING_EMOJI[s.feeling]}</span>
                    </>
                  )}
                </div>
              </div>

              {repeatHref && (
                <Link to={repeatHref} className="shrink-0">
                  <Button variant="outline" size="sm">
                    <RefreshCw size={14} />
                    {repeatLabel}
                  </Button>
                </Link>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
