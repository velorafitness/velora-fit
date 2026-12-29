import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import type { SessionDoc } from '../hooks/useSessions';

interface ActivityChartProps {
  sessions: SessionDoc[];
}

interface WeekBucket {
  label: string;
  count: number;
}

export function ActivityChart({ sessions }: ActivityChartProps) {
  const { t } = useTranslation();

  const weeks = useMemo<WeekBucket[]>(() => {
    const now = new Date();
    const buckets: WeekBucket[] = [];
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(now);
      weekStart.setHours(0, 0, 0, 0);
      weekStart.setDate(now.getDate() - i * 7 - ((now.getDay() + 6) % 7));
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);

      const count = sessions.filter((s) => {
        const d = s.completedAt.toDate();
        return d >= weekStart && d < weekEnd;
      }).length;

      buckets.push({
        label:
          i === 0
            ? t('progress.chart.thisWeek')
            : `${i} ${t('progress.chart.weeksAgo')}`,
        count
      });
    }
    return buckets;
  }, [sessions, t]);

  const maxCount = Math.max(...weeks.map((w) => w.count), 1);
  const totalInPeriod = weeks.reduce((sum, w) => sum + w.count, 0);

  return (
    <Card>
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="font-display text-lg font-bold">
          {t('progress.chart.title')}
        </h2>
        <span className="text-xs text-muted">
          {totalInPeriod} {t('progress.chart.totalLabel')}
        </span>
      </div>

      {totalInPeriod === 0 ? (
        <p className="text-sm text-muted text-center py-8">
          {t('progress.chart.empty')}
        </p>
      ) : (
        <div className="flex items-end justify-around gap-3 h-32">
          {weeks.map((w) => {
            const heightPct = (w.count / maxCount) * 100;
            return (
              <div
                key={w.label}
                className="flex flex-col items-center gap-1.5 flex-1"
              >
                <span className="text-xs font-semibold tabular-nums text-text">
                  {w.count}
                </span>
                <div className="w-full flex items-end" style={{ height: '80px' }}>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-primary/70 to-primary transition-all"
                    style={{
                      height: `${Math.max(heightPct, w.count > 0 ? 8 : 0)}%`
                    }}
                    aria-hidden
                  />
                </div>
                <span className="text-[10px] text-muted text-center leading-tight">
                  {w.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
