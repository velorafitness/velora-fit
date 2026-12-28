import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { LoadingScreen } from './LoadingScreen';

interface OnboardingGateProps {
  children: ReactNode;
}

export function OnboardingGate({ children }: OnboardingGateProps) {
  const { user, authEnabled } = useAuth();
  const { profile, loading } = useUserProfile(user?.uid);

  // Tryb demo — bez Firebase nie ma onboardingu
  if (!authEnabled) {
    return <>{children}</>;
  }

  if (loading) {
    return <LoadingScreen />;
  }

  // Brak profilu albo onboarding nieukończony → onboarding
  if (!profile || !profile.onboardingCompleted) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}
