import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock } from 'lucide-react';
import { ExerciseMedia } from './ExerciseMedia';
import {
  DIFFICULTY_LABEL_KEYS,
  REVIEW_STATUS_LABEL_KEYS,
  type Exercise
} from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
}

/**
 * Karta ćwiczenia w siatce biblioteki.
 * Pokazuje: media (zdjęcie/wideo/placeholder), nazwę, poziom, czas, badges.
 */
export function ExerciseCard({ exercise }: ExerciseCardProps) {
  const { t } = useTranslation();

  const isDraft = exercise.reviewStatus === 'draft';
  const isPending = exercise.reviewStatus === 'pending-review';

  return (
    <Link
      to={`/exercises/${exercise.id}`}
      className="group block rounded-2xl bg-surface border border-border overflow-hidden hover:border-primary/50 hover:bg-surface-2 transition-all"
    >
      {/* Media + badges */}
      <div className="relative">
        <ExerciseMedia
          media={exercise.media}
          alt={exercise.name.pl}
          className="rounded-none border-0 border-b border-border"
        />

        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          {isDraft && (
            <span className="rounded-md bg-amber-500/20 border border-amber-500/40 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 uppercase tracking-wide backdrop-blur-sm">
              {t(REVIEW_STATUS_LABEL_KEYS.draft)}
            </span>
          )}
          {isPending && (
            <span className="rounded-md bg-blue-500/20 border border-blue-500/40 px-1.5 py-0.5 text-[10px] font-semibold text-blue-300 uppercase tracking-wide backdrop-blur-sm">
              {t(REVIEW_STATUS_LABEL_KEYS['pending-review'])}
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-display font-bold text-text group-hover:text-primary transition-colors leading-tight line-clamp-2">
          {exercise.name.pl}
        </h3>

        <p className="text-xs text-muted mt-1 line-clamp-2">
          {exercise.description.pl}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-muted">
          <span className="rounded-md bg-surface-2 px-2 py-0.5">
            {t(DIFFICULTY_LABEL_KEYS[exercise.difficulty])}
          </span>

          {exercise.estimatedDuration && (
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {exercise.estimatedDuration}s
            </span>
          )}

          {exercise.equipment.length === 0 && (
            <span className="rounded-md bg-surface-2 px-2 py-0.5">
              {t('exercises.badges.noEquipment')}
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-primary group-hover:underline">
            {t('exercises.card.viewDetails')}
          </span>
          <ArrowRight
            size={14}
            className="text-primary group-hover:translate-x-0.5 transition-transform"
          />
        </div>
      </div>
    </Link>
  );
}
