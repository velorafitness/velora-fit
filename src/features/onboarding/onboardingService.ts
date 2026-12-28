import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc
} from 'firebase/firestore';
import { db } from '@/services/firebase';
import {
  ONBOARDING_VERSION,
  type OnboardingData,
  type UserProfile
} from './types';

function parseNumber(raw: string): number | undefined {
  const trimmed = raw.trim().replace(',', '.');
  if (!trimmed) return undefined;
  const n = Number(trimmed);
  if (!Number.isFinite(n)) return undefined;
  return n;
}

function buildProfileData(
  data: OnboardingData,
  auth: { email: string; displayName: string }
): Omit<UserProfile, 'createdAt' | 'updatedAt' | 'onboardingCompletedAt'> {
  const age = parseNumber(data.age);
  const heightCm = parseNumber(data.heightCm);
  const weightKg = parseNumber(data.weightKg);

  return {
    email: auth.email,
    displayName: auth.displayName,
    age,
    heightCm,
    weightKg,
    units: data.units,
    experienceLevel: (data.experienceLevel ?? 1) as UserProfile['experienceLevel'],
    goals: data.goals,
    workoutLocations: data.workoutLocations,
    equipment: data.equipment,
    preferredDays: data.preferredDays,
    preferredDuration: (data.preferredDuration ?? 30) as UserProfile['preferredDuration'],
    preferredTime: (data.preferredTime ?? 'anytime') as UserProfile['preferredTime'],
    limitationsNote: data.limitationsNote.trim() || undefined,
    onboardingCompleted: true,
    onboardingVersion: ONBOARDING_VERSION,
    xp: 0,
    level: 1
  };
}

interface SaveContext {
  uid: string;
  email: string;
  displayName: string;
}

export async function saveOnboarding(
  ctx: SaveContext,
  data: OnboardingData
): Promise<void> {
  if (!db) {
    const err = new Error('Firestore is not configured (db is null)') as Error & {
      code?: string;
    };
    err.code = 'firestore-not-configured';
    throw err;
  }

  const ref = doc(db, 'users', ctx.uid);
  const snap = await getDoc(ref);
  const isFirstTime = !snap.exists();

  const profileData = buildProfileData(data, {
    email: ctx.email,
    displayName: ctx.displayName
  });

  const payload: Record<string, unknown> = {
    ...profileData,
    onboardingCompleted: true,
    onboardingCompletedAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  if (isFirstTime) {
    payload.createdAt = serverTimestamp();
  } else {
    const existing = snap.data() as Partial<UserProfile>;
    if (existing.createdAt) payload.createdAt = existing.createdAt;
    if (typeof existing.xp === 'number') payload.xp = existing.xp;
    if (typeof existing.level === 'number') payload.level = existing.level;
  }

  await setDoc(ref, payload, { merge: true });
}
