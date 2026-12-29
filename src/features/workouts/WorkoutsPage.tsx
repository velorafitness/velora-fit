import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PlanCard } from '@/features/plans/components/PlanCard';
import { PLANS } from '@/features/plans/data';

export function WorkoutsPage() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('workouts.title')}
        </h1>
        <p className="text-muted mt-1">{t('workouts.subtitle')}</p>
      </div>

      {PLANS.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="font-display text-lg font-bold">
              {t('workouts.sections.readyPlans')}
            </h2>
            <p className="text-sm text-muted mt-0.5">
              {t('workouts.sections.readyPlansSub')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </section>
      )}

      <Card>
        <h2 className="font-display text-lg font-bold">
          {t('workouts.sections.quickExercise')}
        </h2>
        <p className="text-sm text-muted mt-1">
          {t('workouts.sections.quickExerciseBody')}
        </p>
        <Link to="/discover" className="inline-block mt-4">
          <Button variant="outline">
            {t('workouts.sections.openLibrary')}
            <ArrowRight size={16} />
          </Button>
        </Link>
      </Card>
    </div>
  );
}
