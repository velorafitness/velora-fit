import '@/services/i18n';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/hooks/useTheme';
import { ReducedMotionProvider } from '@/hooks/useReducedMotion';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReducedMotionProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </ReducedMotionProvider>
  );
}
