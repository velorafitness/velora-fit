import { useEffect, useState } from 'react';

/**
 * Wymusza re-render co `intervalMs` milisekund.
 * Używane do timerów opartych o Date.now() — nie do zliczania od zera.
 */
export function useTick(intervalMs: number = 250): void {
  const [, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
}
