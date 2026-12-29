import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, Clock, ArrowRight } from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { FilterChips } from './components/FilterChips';
import { CategoryTabs } from './components/CategoryTabs';
import { ExerciseMedia } from './components/ExerciseMedia';
import { FavoriteButton } from './components/FavoriteButton';
import { CATALOG_50, type CatalogExercise } from './data/catalog50';
import {
  emptyFilter,
  type ExerciseCategory,
  type ExerciseFilterState
} from './types';
import { useAuth } from '@/features/auth/AuthContext';
import { useFavorites } from '@/features/favorites/hooks/useFavorites';
import { useSessions } from '@/features/progress/hooks/useSessions';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l');
}

function matchesQuery(ex: CatalogExercise, query: string): boolean {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const text = normalize(`${ex.namePl} ${ex.nameEn}`).replace(/-/g, ' ');
  return tokens.every((t) => text.includes(t));
}

const DIFFICULTY_LABELS: Record<number, string> = {
  1: 'Wprowadzenie',
  2: 'Podstawowy',
  3: 'Średni',
  4: 'Zaawansowany',
  5: 'Specjalistyczny'
};

export function ExerciseLibraryPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [filters, setFilters] = useState<ExerciseFilterState>(emptyFilter());

  const { favoriteIds, toggle: toggleFavorite } = useFavorites(user?.uid);
  const { sessions } = useSessions(user?.uid);

  // Derive recently-done exercise IDs from session history (unique, most recent first)
  const recentExerciseIds = useMemo(() => {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const s of sessions) {
      if (!seen.has(s.exerciseId)) {
        seen.add(s.exerciseId);
        result.push(s.exerciseId);
      }
    }
    return result;
  }, [sessions]);

  const exercises = useMemo(() => {
    return CATALOG_50.filter((ex) => {
      if (!matchesQuery(ex, filters.query)) return false;
      if (filters.category !== 'all' && ex.category !== filters.category) {
        return false;
      }
      if (filters.noEquipment && ex.equipment.length > 0) return false;
      if (filters.homeFriendly && ex.equipment.length > 0) return false;
      if (filters.beginnerFriendly && ex.difficulty > 2) return false;
      if (filters.favoritesOnly && !favoriteIds.has(ex.id)) return false;
      if (filters.recentOnly && !recentExerciseIds.includes(ex.id)) {
        return false;
      }
      return true;
    }).sort((a, b) => a.namePl.localeCompare(b.namePl, 'pl'));
  }, [filters, favoriteIds, recentExerciseIds]);

  const setQuery = (query: string) => setFilters((f) => ({ ...f, query }));
  const setCategory = (category: ExerciseCategory | 'all') =>
    setFilters((f) => ({ ...f, category }));
  const toggleFilter = (
    key:
      | 'noEquipment'
      | 'homeFriendly'
      | 'noJump'
      | 'beginnerFriendly'
      | 'favoritesOnly'
      | 'recentOnly'
  ) => setFilters((f) => ({ ...f, [key]: !f[key] }));

  const clearFilters = () =>
    setFilters((f) => ({
      ...f,
      noEquipment: false,
      homeFriendly: false,
      noJump: false,
      beginnerFriendly: false,
      favoritesOnly: false,
      recentOnly: false
    }));

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.category !== 'all' ||
    filters.noEquipment ||
    filters.homeFriendly ||
    filters.noJump ||
    filters.beginnerFriendly ||
    filters.favoritesOnly ||
    filters.recentOnly;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('exercises.library.title')}
        </h1>
        <p className="text-muted mt-1">{t('exercises.library.subtitle')}</p>
      </div>

      <SearchBar value={filters.query} onChange={setQuery} />
      <CategoryTabs active={filters.category} onChange={setCategory} />

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-muted uppercase tracking-wider">
          <SlidersHorizontal size={14} />
          {t('exercises.filters.label')}
        </div>
        <FilterChips
          filters={filters}
          onToggle={toggleFilter}
          onClearAll={clearFilters}
        />
      </div>

      <div className="flex items-center justify-between text-sm text-muted">
        <p>
          {hasActiveFilters
            ? t('exercises.library.resultsFiltered', {
                visible: exercises.length,
                total: CATALOG_50.length
              })
            : t('exercises.library.results', { count: CATALOG_50.length })}
        </p>
      </div>

      {exercises.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-border p-10 text-center">
          <p className="font-display font-bold text-lg mb-1">
            {t('exercises.library.empty.title')}
          </p>
          <p className="text-sm text-muted">
            {t('exercises.library.empty.body')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {exercises.map((ex) => {
            const isFav = favoriteIds.has(ex.id);
            return (
              <div
                key={ex.id}
                className="group rounded-2xl bg-surface border border-border overflow-hidden hover:border-primary/50 hover:bg-surface-2 transition-all"
              >
                <Link to={`/exercises/${ex.id}`} className="block">
                  <div className="relative">
                    <ExerciseMedia
                      media={{
                        videoUrl: ex.videoUrl,
                        thumbnailUrl: ex.posterUrl,
                        mediaStatus: 'reviewed'
                      }}
                      alt={ex.namePl}
                      className="rounded-none border-0 border-b border-border"
                    />
                    <div className="absolute top-2 right-2">
                      <div className="rounded-full bg-black/60 backdrop-blur-sm">
                        <FavoriteButton
                          isFavorite={isFav}
                          onToggle={() => toggleFavorite(ex.id)}
                          variant="icon"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display font-bold text-text group-hover:text-primary transition-colors leading-tight line-clamp-2">
                      {ex.namePl}
                    </h3>
                    <p className="text-xs text-muted mt-1">{ex.nameEn}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-muted">
                      <span className="rounded-md bg-surface-2 px-2 py-0.5">
                        {DIFFICULTY_LABELS[ex.difficulty]}
                      </span>
                      {ex.equipment.length === 0 && (
                        <span className="rounded-md bg-surface-2 px-2 py-0.5">
                          {t('exercises.badges.noEquipment')}
                        </span>
                      )}
                    </div>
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
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
