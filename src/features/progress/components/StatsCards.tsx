import { useTranslation } from 'react-i18next';
import { Dumbbell, Clock, Star } from 'lucide-react';
import { Card } from '@/components/ui/Card';

interface StatsCardsProps {
  totalSessions: number;
  totalSeconds: number;
  totalXp: number;
}

export function StatsCards({
  totalSessions,
  totalSeconds,
  totalXp
}: StatsCardsProps) {
  const { t } = useTranslation();

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const timeLabel =
    hours > 0
      ? `${hours} ${t('progress.stats.hoursShort')} ${minutes} ${t('progress.stats.minutesShort')}`
      : `${minutes} ${t('progress.stats.minutesShort')}`;

  return (
    <div className="grid grid-cols-3 gap-3">
      <Card className="text-center py-4">
        <Dumbbell size={18} className="text-primary mx-auto mb-1" />
        <p className="font-display text-2xl font-extrabold tabular-nums">
          {totalSessions}
        </p>
        <p className="text-[11px] text-muted mt-0.5 uppercase tracking-wider">
          {t('progress.stats.sessions')}
        </p>
      </Card>

      <Card className="text-center py-4">
        <Clock size={18} className="text-primary mx-auto mb-1" />
        <p className="font-display text-lg font-extrabold tabular-nums leading-tight">
          {timeLabel}
        </p>
        <p className="text-[11px] text-muted mt-0.5 uppercase tracking-wider">
          {t('progress.stats.totalTime')}
        </p>
      </Card>

      <Card className="text-center py-4">
        <Star size={18} className="text-primary mx-auto mb-1" />
        <p className="font-display text-2xl font-extrabold text-primary tabular-nums">
          {totalXp}
        </p>
        <p className="text-[11px] text-muted mt-0.5 uppercase tracking-wider">
          {t('progress.stats.totalXp')}
        </p>
      </Card>
    </div>
  );
}
