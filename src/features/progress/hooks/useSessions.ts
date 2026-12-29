import { useEffect, useState } from 'react';
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  type Timestamp
} from 'firebase/firestore';
import { db } from '@/services/firebase';
import type {
  SessionExercise,
  SessionFeeling,
  SessionSet
} from '@/features/sessions/types';

export interface NormalizedSession {
  id: string;
  type: 'single-exercise' | 'multi-exercise';
  planId?: string;
  exercises: SessionExercise[];
  startedAt: Timestamp;
  completedAt: Timestamp;
  durationSeconds: number;
  awardedXp: number;
  feeling?: SessionFeeling;
  note?: string;
}

interface UseSessionsResult {
  sessions: NormalizedSession[];
  loading: boolean;
  error: Error | null;
}

const MAX_SESSIONS = 100;

function normalize(raw: Record<string, unknown>, id: string): NormalizedSession {
  const base = {
    id,
    startedAt: raw.startedAt as Timestamp,
    completedAt: raw.completedAt as Timestamp,
    durationSeconds: (raw.durationSeconds as number) ?? 0,
    awardedXp: (raw.awardedXp as number) ?? 0,
    feeling: (raw.feeling as SessionFeeling | undefined) ?? undefined,
    note: (raw.note as string | undefined) ?? undefined
  };

  if (raw.type === 'multi-exercise' && Array.isArray(raw.exercises)) {
    return {
      ...base,
      type: 'multi-exercise',
      planId: (raw.planId as string | undefined) ?? undefined,
      exercises: raw.exercises as SessionExercise[]
    };
  }

  // legacy single-exercise
  return {
    ...base,
    type: 'single-exercise',
    exercises: [
      {
        exerciseId: (raw.exerciseId as string) ?? '',
        sets: (raw.sets as SessionSet[]) ?? []
      }
    ]
  };
}

export function useSessions(uid: string | undefined): UseSessionsResult {
  const [sessions, setSessions] = useState<NormalizedSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!uid || !db) {
      setSessions([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const ref = collection(db, 'users', uid, 'sessions');
    const q = query(ref, orderBy('completedAt', 'desc'), limit(MAX_SESSIONS));

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) =>
          normalize(d.data() as Record<string, unknown>, d.id)
        );
        setSessions(list);
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err as Error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [uid]);

  return { sessions, loading, error };
}
