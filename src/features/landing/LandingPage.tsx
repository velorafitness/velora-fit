import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/features/auth/AuthContext';

export function LandingPage() {
  const { t } = useTranslation();
  const { user, authEnabled } = useAuth();

  // Gdy auth jest włączony: nowy user → /register.
  // Gdy auth wyłączony (demo): idziemy prosto do /dashboard.
  const registerTarget = authEnabled ? '/register' : '/dashboard';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgb(var(--c-primary) / 0.35), transparent 55%)'
        }}
      />

      <div className="relative z-10 max-w-md w-full animate-fade-up">
        <div className="mb-8 flex justify-center">
          <VeloraLogo size="xl" animated />
        </div>

        <p className="text-muted text-lg mb-10">{t('landing.slogan')}</p>

        {user ? (
          <Link to="/dashboard" className="block">
            <Button size="lg" className="w-full">
              {t('landing.continue')}
              <ArrowRight size={18} />
            </Button>
          </Link>
        ) : (
          <>
            <Link to={registerTarget} className="block">
              <Button size="lg" className="w-full">
                {t('landing.start')}
                <ArrowRight size={18} />
              </Button>
            </Link>

            {authEnabled && (
              <p className="mt-6 text-sm text-muted">
                {t('landing.haveAccount')}{' '}
                <Link
                  to="/login"
                  className="text-primary font-medium hover:underline"
                >
                  {t('landing.signIn')}
                </Link>
              </p>
            )}
          </>
        )}

        <p className="mt-8 text-xs text-muted">{t('landing.previewNote')}</p>
      </div>
    </div>
  );
}
