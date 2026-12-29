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
import type { SessionFeeling, SessionSet } from '@/features/sessions/types';

export interface SessionDoc {
  id: string;
  exerciseId: string;
  startedAt: Timestamp;
  completedAt: Timestamp;
  durationSeconds: number;
  awardedXp: number;
  feeling?: SessionFeeling;
  note?: string;
  sets: SessionSet[];
}

interface UseSessionsResult {
  sessions: SessionDoc[];
  loading: boolean;
  error: Error | null;
}

const MAX_SESSIONS = 100;

export function useSessions(uid: string | undefined): UseSessionsResult {
  const [sessions, setSessions] = useState<SessionDoc[]>([]);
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
        const list: SessionDoc[] = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            exerciseId: data.exerciseId,
            startedAt: data.startedAt,
            completedAt: data.completedAt,
            durationSeconds: data.durationSeconds ?? 0,
            awardedXp: data.awardedXp ?? 0,
            feeling: data.feeling ?? undefined,
            note: data.note ?? undefined,
            sets: data.sets ?? []
          };
        });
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
