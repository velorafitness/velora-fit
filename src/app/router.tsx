import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/routing/ProtectedRoute';
import { PublicOnlyRoute } from '@/components/routing/PublicOnlyRoute';
import { OnboardingGate } from '@/components/routing/OnboardingGate';
import { LandingPage } from '@/features/landing/LandingPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { ResetPasswordPage } from '@/features/auth/ResetPasswordPage';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import { DashboardPage } from '@/features/dashboard/DashboardPage';
import { WorkoutsPage } from '@/features/workouts/WorkoutsPage';
import { DiscoverPage } from '@/features/discover/DiscoverPage';
import { ExerciseDetailPage } from '@/features/exercises/ExerciseDetailPage';
import { SessionFlowPage } from '@/features/sessions/SessionFlowPage';
import { WorkoutFlowPage } from '@/features/sessions/WorkoutFlowPage';
import { ProgressPage } from '@/features/progress/ProgressPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { AboutPage } from '@/features/static/AboutPage';
import { TermsPage } from '@/features/static/TermsPage';
import { PrivacyPage } from '@/features/static/PrivacyPage';
import { DisclaimerPage } from '@/features/static/DisclaimerPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <LoginPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <RegisterPage />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/reset"
          element={
            <PublicOnlyRoute>
              <ResetPasswordPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />

        {/* Single-exercise session */}
        <Route
          path="/workouts/session/:exerciseId"
          element={
            <ProtectedRoute>
              <OnboardingGate>
                <SessionFlowPage />
              </OnboardingGate>
            </ProtectedRoute>
          }
        />

        {/* Multi-exercise session (plan) */}
        <Route
          path="/workouts/plan-session/:planId"
          element={
            <ProtectedRoute>
              <OnboardingGate>
                <WorkoutFlowPage />
              </OnboardingGate>
            </ProtectedRoute>
          }
        />

        <Route
          element={
            <ProtectedRoute>
              <OnboardingGate>
                <AppLayout />
              </OnboardingGate>
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workouts" element={<WorkoutsPage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/exercises/:id" element={<ExerciseDetailPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  );
}
