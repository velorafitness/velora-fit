import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { LoadingScreen } from './LoadingScreen';

interface PublicOnlyRouteProps {
  children: ReactNode;
}

export function PublicOnlyRoute({ children }: PublicOnlyRouteProps) {
  const { user, loading, authEnabled } = useAuth();
  const location = useLocation();

  if (!authEnabled) {
    return <>{children}</>;
  }

  if (loading) {
    return <LoadingScreen />;
  }

  if (user) {
    const from =
      (location.state as { from?: { pathname?: string } } | null)?.from
        ?.pathname ?? '/dashboard';
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
}
