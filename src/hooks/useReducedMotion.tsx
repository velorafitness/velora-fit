import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';

const STORAGE_KEY = 'velora:reduce-motion';

type Preference = boolean | null;

interface ReducedMotionContextValue {
  /** Efektywna wartość: preferencja użytkownika lub systemu. */
  effective: boolean;
  /** Preferencja użytkownika: true / false / null (zgodnie z systemem). */
  preference: Preference;
  /** Czy system preferuje ograniczony ruch. */
  systemReduced: boolean;
  setPreference: (value: Preference) => void;
}

const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(
  null
);

export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<Preference>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
    return null;
  });

  const [systemReduced, setSystemReduced] = useState<boolean>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setSystemReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (preference === null) {
      delete document.documentElement.dataset.reduceMotion;
    } else {
      document.documentElement.dataset.reduceMotion = String(preference);
    }
  }, [preference]);

  const setPreference = useCallback((value: Preference) => {
    setPreferenceState(value);
    if (value === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, String(value));
    }
  }, []);

  const effective = preference ?? systemReduced;

  const value = useMemo(
    () => ({ effective, preference, systemReduced, setPreference }),
    [effective, preference, systemReduced, setPreference]
  );

  return (
    <ReducedMotionContext.Provider value={value}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

export function useReducedMotion(): ReducedMotionContextValue {
  const ctx = useContext(ReducedMotionContext);
  if (!ctx) {
    throw new Error(
      'useReducedMotion must be used within ReducedMotionProvider'
    );
  }
  return ctx;
}
