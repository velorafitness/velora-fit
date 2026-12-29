import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SlidersHorizontal } from 'lucide-react';
import { SearchBar } from './components/SearchBar';
import { FilterChips } from './components/FilterChips';
import { CategoryTabs } from './components/CategoryTabs';
import { ExerciseCard } from './components/ExerciseCard';
import { useExerciseSearch } from './hooks/useExerciseSearch';
import { emptyFilter, type ExerciseCategory, type ExerciseFilterState } from './types';

export function ExerciseLibraryPage() {
  const { t } = useTranslation();
  const [filters, setFilters] = useState<ExerciseFilterState>(emptyFilter());

  const { exercises, totalCount, visibleCount } = useExerciseSearch(filters);

  const setQuery = (query: string) =>
    setFilters((f) => ({ ...f, query }));

  const setCategory = (category: ExerciseCategory | 'all') =>
    setFilters((f) => ({ ...f, category }));

  const toggleFilter = (
    key: 'noEquipment' | 'homeFriendly' | 'noJump' | 'beginnerFriendly'
  ) =>
    setFilters((f) => ({ ...f, [key]: !f[key] }));

  const clearFilters = () =>
    setFilters((f) => ({
      ...f,
      noEquipment: false,
      homeFriendly: false,
      noJump: false,
      beginnerFriendly: false
    }));

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.category !== 'all' ||
    filters.noEquipment ||
    filters.homeFriendly ||
    filters.noJump ||
    filters.beginnerFriendly;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('exercises.library.title')}
        </h1>
        <p className="text-muted mt-1">{t('exercises.library.subtitle')}</p>
      </div>

      {/* Search */}
      <SearchBar value={filters.query} onChange={setQuery} />

      {/* Category tabs */}
      <CategoryTabs active={filters.category} onChange={setCategory} />

      {/* Filters */}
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

      {/* Results counter */}
      <div className="flex items-center justify-between text-sm text-muted">
        <p>
          {hasActiveFilters
            ? t('exercises.library.resultsFiltered', {
                visible: visibleCount,
                total: totalCount
              })
            : t('exercises.library.results', { count: totalCount })}
        </p>
      </div>

      {/* Grid */}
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
          {exercises.map((ex) => (
            <ExerciseCard key={ex.id} exercise={ex} />
          ))}
        </div>
      )}
    </div>
  );
}
