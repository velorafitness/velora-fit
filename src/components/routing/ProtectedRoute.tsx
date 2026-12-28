import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { LoadingScreen } from './LoadingScreen';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading, authEnabled } = useAuth();
  const location = useLocation();

  // Tryb demo — Firebase nieskonfigurowany. Nie blokuj dostępu.
  if (!authEnabled) {
    return <>{children}</>;
  }

  if (loading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{
          from: { pathname: location.pathname, search: location.search }
        }}
        replace
      />
    );
  }

  return <>{children}</>;
}
