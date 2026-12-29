import {
  collection,
  doc,
  runTransaction,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/services/firebase';
import { computeLevel } from './xp';
import {
  XP_REWARDS,
  type SessionFeeling,
  type SessionSet
} from './types';

interface SaveSessionContext {
  uid: string;
  exerciseId: string;
  startedAt: Date;
  completedAt: Date;
  sets: SessionSet[];
  feeling?: SessionFeeling;
  note?: string;
}

export interface SavedSessionResult {
  sessionId: string;
  awardedXp: number;
  newXp: number;
  newLevel: number;
  leveledUp: boolean;
}

export async function saveSession(
  ctx: SaveSessionContext
): Promise<SavedSessionResult> {
  if (!db) {
    const err = new Error('Firestore not configured') as Error & {
      code?: string;
    };
    err.code = 'firestore-not-configured';
    throw err;
  }

  const xpReward = XP_REWARDS['single-exercise'];
  const userRef = doc(db, 'users', ctx.uid);
  const sessionsCol = collection(db, 'users', ctx.uid, 'sessions');
  const sessionRef = doc(sessionsCol);

  const durationMs = ctx.completedAt.getTime() - ctx.startedAt.getTime();
  const durationSeconds = Math.max(0, Math.round(durationMs / 1000));

  const sessionData = {
    type: 'single-exercise' as const,
    status: 'completed' as const,
    exerciseId: ctx.exerciseId,
    startedAt: Timestamp.fromDate(ctx.startedAt),
    completedAt: Timestamp.fromDate(ctx.completedAt),
    durationSeconds,
    sets: ctx.sets,
    feeling: ctx.feeling ?? null,
    note: ctx.note ?? null,
    awardedXp: xpReward,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  const result = await runTransaction(db, async (tx) => {
    const userSnap = await tx.get(userRef);
    const userData = userSnap.data();
    const currentXp = (userData?.xp as number | undefined) ?? 0;
    const currentLevel = (userData?.level as number | undefined) ?? 1;

    const newXp = currentXp + xpReward;
    const newLevel = computeLevel(newXp);
    const leveledUp = newLevel > currentLevel;

    tx.set(sessionRef, sessionData);
    tx.update(userRef, {
      xp: newXp,
      level: newLevel,
      lastSessionAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    return { newXp, newLevel, leveledUp };
  });

  return {
    sessionId: sessionRef.id,
    awardedXp: xpReward,
    newXp: result.newXp,
    newLevel: result.newLevel,
    leveledUp: result.leveledUp
  };
}
