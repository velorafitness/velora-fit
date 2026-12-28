import '@/services/i18n';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/hooks/useTheme';
import { ReducedMotionProvider } from '@/hooks/useReducedMotion';
import { AuthProvider } from '@/features/auth/AuthContext';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ReducedMotionProvider>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </ReducedMotionProvider>
  );
}
