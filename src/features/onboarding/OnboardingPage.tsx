import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { LoadingScreen } from '@/components/routing/LoadingScreen';
import { useAuth } from '@/features/auth/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { OnboardingShell } from './components/OnboardingShell';
import { BasicInfoStep } from './steps/BasicInfoStep';
import { ExperienceStep } from './steps/ExperienceStep';
import { GoalsStep } from './steps/GoalsStep';
import { LocationStep } from './steps/LocationStep';
import { EquipmentStep } from './steps/EquipmentStep';
import { TimeStep } from './steps/TimeStep';
import { ComfortStep } from './steps/ComfortStep';
import { SummaryStep } from './steps/SummaryStep';
import {
  useOnboardingDraft,
  clearOnboardingDraft
} from './useOnboardingDraft';
import { saveOnboarding } from './onboardingService';
import {
  AGE_MAX,
  AGE_MIN,
  HEIGHT_MAX,
  HEIGHT_MIN,
  TOTAL_STEPS,
  WEIGHT_MAX,
  WEIGHT_MIN,
  type OnboardingData
} from './types';

function isNumericInRange(raw: string, min: number, max: number): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  const n = Number(trimmed.replace(',', '.'));
  if (!Number.isFinite(n)) return false;
  return n >= min && n <= max;
}

function validateStep(step: number, data: OnboardingData): boolean {
  switch (step) {
    case 0: {
      if (!isNumericInRange(data.age, AGE_MIN, AGE_MAX)) return false;
      if (!isNumericInRange(data.heightCm, HEIGHT_MIN, HEIGHT_MAX)) return false;
      if (!isNumericInRange(data.weightKg, WEIGHT_MIN, WEIGHT_MAX)) return false;
      return true;
    }
    case 1:
      return data.experienceLevel !== null;
    case 2:
      return data.goals.length > 0;
    case 3:
      return data.workoutLocations.length > 0;
    case 4:
      return data.equipment.length > 0;
    case 5:
      return (
        data.preferredDays.length > 0 &&
        data.preferredDuration !== null &&
        data.preferredTime !== null
      );
    case 6:
      return true;
    case 7:
      return true;
    default:
      return true;
  }
}

export function OnboardingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, authEnabled, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading } = useUserProfile(user?.uid);

  const { draft, update, setStep, reset } = useOnboardingDraft(user?.uid);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!profile || !profile.onboardingCompleted) return;
    if (draft.data.experienceLevel !== null) return;
    update({
      age: profile.age?.toString() ?? '',
      heightCm: profile.heightCm?.toString() ?? '',
      weightKg: profile.weightKg?.toString() ?? '',
      units: profile.units ?? 'metric',
      experienceLevel: profile.experienceLevel ?? null,
      goals: profile.goals ?? [],
      workoutLocations: profile.workoutLocations ?? [],
      equipment: profile.equipment ?? [],
      preferredDays: profile.preferredDays ?? [],
      preferredDuration: profile.preferredDuration ?? null,
      preferredTime: profile.preferredTime ?? null,
      limitationsNote: profile.limitationsNote ?? ''
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  if (!authEnabled) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
        <div className="max-w-sm">
          <h1 className="font-display text-2xl font-bold mb-2">
            {t('auth.demo.title')}
          </h1>
          <p className="text-muted mb-6 text-sm">{t('auth.demo.body')}</p>
          <Link to="/dashboard">
            <Button>
              <ArrowLeft size={16} />
              {t('landing.continue')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (authLoading || profileLoading) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const step = draft.step;
  const canNext = validateStep(step, draft.data);
  const isLastStep = step === TOTAL_STEPS - 1;

  async function handleNext() {
    if (!canNext || !user) return;

    if (!isLastStep) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      await saveOnboarding(
        {
          uid: user.uid,
          email: user.email ?? profile?.email ?? '',
          displayName: user.displayName ?? profile?.displayName ?? ''
        },
        draft.data
      );
      clearOnboardingDraft(user.uid);
      reset();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[Onboarding] save failed:', err);

      const code = (err as { code?: string })?.code;
      const message = (err as { message?: string })?.message;

      let msg: string;
      if (code === 'permission-denied') {
        msg = 'onboarding.errors.permissionDenied';
      } else if (code === 'not-found' || code === 'failed-precondition') {
        msg = 'onboarding.errors.firestoreNotReady';
      } else if (code === 'unavailable') {
        msg = 'onboarding.errors.networkError';
      } else if (code === 'unauthenticated') {
        msg = 'onboarding.errors.sessionExpired';
      } else if (code === 'firestore-not-configured') {
        msg = 'onboarding.errors.firestoreNotConfigured';
      } else {
        msg = 'onboarding.errors.generic';
      }

      if (import.meta.env.DEV && message) {
        // eslint-disable-next-line no-console
        console.error('[Onboarding] code:', code, 'message:', message);
      }

      setSubmitError(msg);
      setSubmitting(false);
    }
  }

  function handleBack() {
    if (step > 0) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  const stepTitles: Record<number, string> = {
    0: t('onboarding.basic.title'),
    1: t('onboarding.experience.title'),
    2: t('onboarding.goals.title'),
    3: t('onboarding.location.title'),
    4: t('onboarding.equipment.title'),
    5: t('onboarding.time.title'),
    6: t('onboarding.comfort.title'),
    7: t('onboarding.summary.title')
  };

  const nextLabel = isLastStep
    ? profile?.onboardingCompleted
      ? t('onboarding.save')
      : t('onboarding.finish')
    : undefined;

  return (
    <OnboardingShell
      step={step}
      total={TOTAL_STEPS}
      onBack={handleBack}
      onNext={handleNext}
      canNext={canNext}
      submitting={submitting}
      nextLabel={nextLabel}
      hideBack={submitting}
    >
      <div key={`step-${step}`} className="animate-fade-up">
        {step === 0 && <BasicInfoStep draft={draft.data} update={update} />}
        {step === 1 && (
          <ExperienceStep draft={draft.data} update={update} />
        )}
        {step === 2 && <GoalsStep draft={draft.data} update={update} />}
        {step === 3 && <LocationStep draft={draft.data} update={update} />}
        {step === 4 && <EquipmentStep draft={draft.data} update={update} />}
        {step === 5 && <TimeStep draft={draft.data} update={update} />}
        {step === 6 && <ComfortStep draft={draft.data} update={update} />}
        {step === 7 && (
          <SummaryStep draft={draft.data} jumpToStep={setStep} />
        )}

        {submitError && (
          <div
            role="alert"
            className="mt-6 rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400"
          >
            {t(submitError)}
          </div>
        )}
      </div>

      <span className="sr-only" aria-live="polite">
        {stepTitles[step]}
      </span>
    </OnboardingShell>
  );
}
