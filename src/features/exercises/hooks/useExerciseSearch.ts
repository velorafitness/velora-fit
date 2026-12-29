import { useMemo } from 'react';
import { EXERCISES } from '../data';
import type { Exercise, ExerciseFilterState } from '../types';

/**
 * Normalizuje tekst do porównań: lowercase + usuwa polskie diakrytyki.
 * Umożliwia wyszukiwanie "pompka" po wpisaniu "pompka" lub "pompką".
 */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l');
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((t) => t.length > 0);
}

/**
 * Sprawdza, czy ćwiczenie pasuje do frazy wyszukiwania.
 * Dopasowanie: wszystkie tokeny z frazy muszą znaleźć się w którymś z pól:
 * - name.pl
 * - name.en
 * - aliases (dowolny alias)
 * - description.pl
 * - description.en
 * - tags
 * - movementPattern
 * - category
 */
function matchesQuery(exercise: Exercise, query: string): boolean {
  const tokens = tokenize(query);
  if (tokens.length === 0) return true;

  const searchableFields = [
    exercise.name.pl,
    exercise.name.en,
    exercise.description.pl,
    exercise.description.en,
    ...exercise.aliases,
    ...exercise.tags,
    exercise.movementPattern,
    exercise.category
  ];

  const searchableText = normalize(searchableFields.join(' '));

  return tokens.every((token) => searchableText.includes(token));
}

/**
 * Sprawdza, czy ćwiczenie spełnia wszystkie aktywne filtry.
 */
function matchesFilters(
  exercise: Exercise,
  filters: ExerciseFilterState
): boolean {
  if (filters.category !== 'all' && exercise.category !== filters.category) {
    return false;
  }

  if (filters.noEquipment && exercise.equipment.length > 0) {
    return false;
  }

  if (filters.homeFriendly && !exercise.homeFriendly) {
    return false;
  }

  if (filters.noJump && exercise.hasJump) {
    return false;
  }

  if (filters.beginnerFriendly && !exercise.beginnerFriendly) {
    return false;
  }

  return true;
}

/**
 * Główny hook — zwraca przefiltrowaną i posortowaną listę ćwiczeń.
 * Sortowanie: alfabetyczne po nazwie (PL).
 */
export function useExerciseSearch(filters: ExerciseFilterState): {
  exercises: Exercise[];
  totalCount: number;
  visibleCount: number;
} {
  const totalCount = EXERCISES.length;

  const exercises = useMemo(() => {
    const filtered = EXERCISES.filter((ex) => {
      if (!matchesQuery(ex, filters.query)) return false;
      if (!matchesFilters(ex, filters)) return false;
      return true;
    });

    // Sortowanie alfabetyczne po polskiej nazwie
    return [...filtered].sort((a, b) =>
      a.name.pl.localeCompare(b.name.pl, 'pl')
    );
  }, [filters]);

  return {
    exercises,
    totalCount,
    visibleCount: exercises.length
  };
}
