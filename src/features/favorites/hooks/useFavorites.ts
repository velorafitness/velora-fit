import { useCallback, useEffect, useState } from 'react';
import {
  addFavorite,
  listFavorites,
  removeFavorite
} from '../favoritesService';
import { db } from '@/services/firebase';

interface UseFavoritesResult {
  favoriteIds: Set<string>;
  loading: boolean;
  toggle: (exerciseId: string) => Promise<void>;
}

export function useFavorites(uid: string | undefined): UseFavoritesResult {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid || !db) {
      setFavoriteIds(new Set());
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    listFavorites(uid)
      .then((ids) => {
        if (!cancelled) setFavoriteIds(new Set(ids));
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.error('[Favorites] load failed:', err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [uid]);

  const toggle = useCallback(
    async (exerciseId: string) => {
      if (!uid) return;
      const isFav = favoriteIds.has(exerciseId);
      try {
        if (isFav) {
          await removeFavorite(uid, exerciseId);
          setFavoriteIds((prev) => {
            const next = new Set(prev);
            next.delete(exerciseId);
            return next;
          });
        } else {
          await addFavorite(uid, exerciseId);
          setFavoriteIds((prev) => {
            const next = new Set(prev);
            next.add(exerciseId);
            return next;
          });
        }
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[Favorites] toggle failed:', err);
      }
    },
    [uid, favoriteIds]
  );

  return { favoriteIds, loading, toggle };
}
