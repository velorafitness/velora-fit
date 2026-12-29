import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Play, Dumbbell } from 'lucide-react';
import { ExerciseMedia } from './components/ExerciseMedia';
import { FavoriteButton } from './components/FavoriteButton';
import { CATALOG_50 } from './data/catalog50';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/AuthContext';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';

const DIFFICULTY_LABELS: Record<number, string> = {
  1: 'Wprowadzenie',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
  5: 'Specjalistyczny'
};

export function ExerciseDetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { favoriteIds, toggle: toggleFavorite } = useFavorites(user?.uid);
  const exercise = CATALOG_50.find((e) => e.id === id);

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

  const isFav = favoriteIds.has(exercise.id);

  return (
    <div className="space-y-6 animate-fade-up">
      <Link to="/discover">
        <Button variant="ghost" size="sm">
          <ArrowLeft size={16} />
          {t('exercises.detail.back')}
        </Button>
      </Link>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-96 shrink-0">
          <ExerciseMedia
            media={{
              videoUrl: exercise.videoUrl,
              thumbnailUrl: exercise.posterUrl,
              mediaStatus: 'reviewed'
            }}
            alt={exercise.namePl}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
                {exercise.namePl}
              </h1>
              <p className="text-sm text-muted mt-1">{exercise.nameEn}</p>
            </div>
            <FavoriteButton
              isFavorite={isFav}
              onToggle={() => toggleFavorite(exercise.id)}
              variant="icon"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted">
              {DIFFICULTY_LABELS[exercise.difficulty]}
            </span>
            {exercise.equipment.length === 0 && (
              <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-muted inline-flex items-center gap-1">
                <Dumbbell size={12} />
                {t('exercises.badges.noEquipment')}
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-2">
            <Link to={`/workouts/session/${exercise.id}`} className="flex-1">
              <Button size="lg" className="w-full">
                <Play size={18} />
                {t('exercises.detail.tryExercise')}
              </Button>
            </Link>
            <FavoriteButton
              isFavorite={isFav}
              onToggle={() => toggleFavorite(exercise.id)}
              variant="button"
            />
          </div>
        </div>
      </div>

      <p className="text-[10px] text-muted/60 text-center pt-2">
        {t('exercises.media.attribution', {
          source: 'free-exercise-3d',
          license: 'CC0'
        })}
      </p>
    </div>
  );
}
