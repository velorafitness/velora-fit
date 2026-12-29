import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock, ListChecks } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { WorkoutPlan } from '../types';

interface PlanCardProps {
  plan: WorkoutPlan;
}

export function PlanCard({ plan }: PlanCardProps) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'pl';

  return (
    <div className="rounded-2xl bg-surface border border-border overflow-hidden">
      <div
        aria-hidden
        className="h-24 relative"
        style={{
          background:
            'radial-gradient(circle at 30% 50%, rgb(var(--c-primary) / 0.4), transparent 70%)'
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-4xl font-extrabold text-primary/30 tracking-tight">
            {plan.name[lang].split(' ')[0]}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl font-bold">{plan.name[lang]}</h3>
        <p className="text-sm text-muted mt-1 leading-relaxed">
          {plan.description[lang]}
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <ListChecks size={13} />
            {t('plans.card.exercisesCount', { count: plan.exercises.length })}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={13} />~{plan.estimatedDurationMinutes}{' '}
            {t('plans.card.minutesShort')}
          </span>
        </div>

        <Link
          to={`/workouts/plan-session/${plan.id}`}
          className="block mt-4"
        >
          <Button className="w-full">
            {t('plans.card.start')}
            <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
}
