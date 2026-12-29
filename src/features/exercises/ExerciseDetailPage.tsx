import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  Clock,
  Target,
  Zap,
  ShieldAlert,
  Info,
  AlertTriangle,
  Dumbbell,
  Play
} from 'lucide-react';
import { ExerciseMedia } from './components/ExerciseMedia';
import { getExerciseById } from './data';
import {
  DIFFICULTY_LABEL_KEYS,
  IMPACT_LABEL_KEYS,
  REVIEW_STATUS_LABEL_KEYS
} from './types';
import { Button } from '@/components/ui/Button';

export function ExerciseDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const exercise = id ? getExerciseById(id) : undefined;

  if (!exercise) {
    return (
      <div className="space-y-6 animate-fade-up">
        <Link to="/discover">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={16} />
            {t('exercises.detail.back')}
          </Button>
        </Link>
        <div className="rounded-2xl bg-surface border border-border p-10 text-center">
          <p className="font-display font-bold text-lg mb-1">
            {t('exercises.detail.notFound.title')}
          </p>
          <p className="text-sm text-muted">
            {t('exercises.detail.notFound.body')}
          </p>
        </div>
      </div>
    );
  }

  const isDraft = exercise.reviewStatus === 'draft';
  const isPending = exercise.reviewStatus === 'pending-review';

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Back */}
      <Link to="/discover">
        <Button variant="ghost" size="sm">
          <ArrowLeft size={16} />
          {t('exercises.detail.back')}
        </Button>
      </Link>

      {/* Header + media */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-80 shrink-0">
          <ExerciseMedia media={exercise.media} alt={exercise.name.pl} />
        </div>

        <div className="flex-1 min-w-0">
          {isDraft && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 px-2 py-1 text-xs font-semibold text-amber-300">
              <AlertTriangle size={12} />
              {t(REVIEW_STATUS_LABEL_KEYS.draft)} ·{' '}
              {t('exercises.detail.draftHint')}
            </div>
          )}
          {isPending && (
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg bg-blue-500/15 border border-blue-500/40 px-2 py-1 text-xs font-semibold text-blue-300">
              <Info size={12} />
              {t(REVIEW_STATUS_LABEL_KEYS['pending-review'])}
            </div>
          )}

          <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
            {exercise.name.pl}
          </h1>
          <p className="text-sm text-muted mt-1">{exercise.name.en}</p>
          <p className="text-muted mt-3">{exercise.description.pl}</p>

          {/* Meta */}
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted">
              {t(DIFFICULTY_LABEL_KEYS[exercise.difficulty])}
            </span>
            <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted">
              {t(IMPACT_LABEL_KEYS[exercise.impactLevel])}
            </span>
            {exercise.estimatedDuration && (
              <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted inline-flex items-center gap-1">
                <Clock size={12} />
                {exercise.estimatedDuration}s
              </span>
            )}
            {exercise.equipment.length === 0 && (
              <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted inline-flex items-center gap-1">
                <Dumbbell size={12} />
                {t('exercises.badges.noEquipment')}
              </span>
            )}
          </div>

          {/* Try button */}
          <div className="mt-5">
            <Link to={`/workouts/session/${exercise.id}`}>
              <Button size="lg" className="w-full sm:w-auto">
                <Play size={18} />
                {t('exercises.detail.tryExercise')}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Cues */}
      <section className="rounded-2xl bg-surface border border-border p-5">
        <h2 className="font-display text-lg font-bold mb-3">
          {t('exercises.detail.howTo')}
        </h2>
        <ol className="space-y-2 list-decimal list-inside">
          {exercise.cues.pl.map((cue, i) => (
            <li key={i} className="text-sm text-text leading-relaxed">
              {cue}
            </li>
          ))}
        </ol>
      </section>

      {/* Common mistakes */}
      {exercise.commonMistakes.pl.length > 0 && (
        <section className="rounded-2xl bg-surface border border-border p-5">
          <h2 className="font-display text-lg font-bold mb-3 flex items-center gap-2">
            <Zap size={18} className="text-amber-400" />
            {t('exercises.detail.commonMistakes')}
          </h2>
          <ul className="space-y-1.5 list-disc list-inside">
            {exercise.commonMistakes.pl.map((mistake, i) => (
              <li key={i} className="text-sm text-muted leading-relaxed">
                {mistake}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Breathing */}
      {exercise.breathing && (
        <section className="rounded-2xl bg-surface border border-border p-5">
          <h2 className="font-display text-lg font-bold mb-2">
            {t('exercises.detail.breathing')}
          </h2>
          <p className="text-sm text-text">{exercise.breathing.pl}</p>
        </section>
      )}

      {/* Safety */}
      {exercise.safetyNotes.pl.length > 0 && (
        <section className="rounded-2xl bg-amber-500/5 border border-amber-500/30 p-5">
          <h2 className="font-display text-lg font-bold mb-3 flex items-center gap-2 text-amber-300">
            <ShieldAlert size={18} />
            {t('exercises.detail.safety')}
          </h2>
          <ul className="space-y-1.5 list-disc list-inside">
            {exercise.safetyNotes.pl.map((note, i) => (
              <li key={i} className="text-sm text-text leading-relaxed">
                {note}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Muscles */}
      <section className="rounded-2xl bg-surface border border-border p-5">
        <h2 className="font-display text-lg font-bold mb-3 flex items-center gap-2">
          <Target size={18} className="text-primary" />
          {t('exercises.detail.muscles')}
        </h2>
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-muted">
              {t('exercises.detail.primaryMuscles')}:{' '}
            </span>
            <span className="text-text">
              {exercise.primaryMuscles.join(', ')}
            </span>
          </div>
          {exercise.secondaryMuscles.length > 0 && (
            <div>
              <span className="text-muted">
                {t('exercises.detail.secondaryMuscles')}:{' '}
              </span>
              <span className="text-text">
                {exercise.secondaryMuscles.join(', ')}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Attribution */}
      {exercise.media.source && (
        <p className="text-[10px] text-muted/60 text-center pt-2">
          {t('exercises.media.attribution', {
            source: exercise.media.source,
            license: exercise.media.license ?? '—'
          })}
        </p>
      )}
    </div>
  );
}
