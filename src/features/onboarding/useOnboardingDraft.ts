import { useCallback, useEffect, useState } from 'react';
import {
  emptyDraft,
  ONBOARDING_VERSION,
  TOTAL_STEPS,
  type OnboardingData,
  type OnboardingDraft
} from './types';

const KEY_PREFIX = 'velora:onboarding:';

function loadDraft(uid: string | undefined): OnboardingDraft {
  if (!uid) return emptyDraft();
  try {
    const raw = localStorage.getItem(KEY_PREFIX + uid);
    if (!raw) return emptyDraft();
    const parsed = JSON.parse(raw) as OnboardingDraft;
    if (
      typeof parsed?.step !== 'number' ||
      parsed.step < 0 ||
      parsed.step >= TOTAL_STEPS ||
      !parsed.data
    ) {
      return emptyDraft();
    }
    return parsed;
  } catch {
    return emptyDraft();
  }
}

function saveDraft(uid: string, draft: OnboardingDraft): void {
  try {
    localStorage.setItem(KEY_PREFIX + uid, JSON.stringify(draft));
  } catch {
    // quota exceeded / private mode — ignorujemy
  }
}

export function useOnboardingDraft(uid: string | undefined) {
  const [draft, setDraft] = useState<OnboardingDraft>(() => loadDraft(uid));

  // Załaduj draft, gdy uid się zmieni (np. logout → login inny user)
  useEffect(() => {
    setDraft(loadDraft(uid));
  }, [uid]);

  // Zapisz draft do localStorage przy każdej zmianie
  useEffect(() => {
    if (!uid) return;
    saveDraft(uid, draft);
  }, [uid, draft]);

  const update = useCallback((patch: Partial<OnboardingData>) => {
    setDraft((d) => ({ ...d, data: { ...d.data, ...patch } }));
  }, []);

  const setStep = useCallback((step: number) => {
    setDraft((d) => ({ ...d, step: Math.max(0, Math.min(TOTAL_STEPS - 1, step)) }));
  }, []);

  const reset = useCallback(() => {
    if (uid) {
      try {
        localStorage.removeItem(KEY_PREFIX + uid);
      } catch {
        // ignore
      }
    }
    setDraft(emptyDraft());
  }, [uid]);

  return { draft, update, setStep, reset };
}

export function clearOnboardingDraft(uid: string): void {
  try {
    localStorage.removeItem(KEY_PREFIX + uid);
  } catch {
    // ignore
  }
}

// Wersjonowanie — gdybyśmy kiedyś zmienili strukturę draftu, można tu dodać migracje.
export const _onboardingVersion = ONBOARDING_VERSION;
