import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MailCheck, X } from 'lucide-react';
import { useAuth } from './AuthContext';
import { resendVerificationEmail } from './authService';
import { auth } from '@/services/firebase';

export function VerifyEmailBanner() {
  const { user } = useAuth();
  const { t } = useTranslation();

  const [verified, setVerified] = useState(user?.emailVerified ?? false);
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setVerified(user?.emailVerified ?? false);
  }, [user?.emailVerified]);

  if (!user || verified || dismissed) return null;

  async function handleCheck() {
    await auth?.currentUser?.reload();
    setVerified(auth?.currentUser?.emailVerified ?? false);
  }

  async function handleResend() {
    setResending(true);
    setResent(false);
    try {
      await resendVerificationEmail();
      setResent(true);
    } catch {
      // silent
    } finally {
      setResending(false);
    }
  }

  return (
    <div className="mb-4 rounded-xl bg-primary/10 border border-primary/30 p-4 flex items-start gap-3">
      <MailCheck
        size={20}
        className="text-primary shrink-0 mt-0.5"
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{t('auth.verifyEmail.title')}</p>
        <p className="text-xs text-muted mt-0.5">
          {t('auth.verifyEmail.body')}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="text-xs font-medium text-primary hover:underline disabled:opacity-40"
          >
            {resending ? '...' : t('auth.verifyEmail.resend')}
          </button>
          <span className="text-xs text-muted">·</span>
          <button
            type="button"
            onClick={handleCheck}
            className="text-xs font-medium text-primary hover:underline"
          >
            {t('auth.verifyEmail.iVerified')}
          </button>
          {resent && (
            <>
              <span className="text-xs text-muted">·</span>
              <span className="text-xs text-success">
                {t('auth.verifyEmail.resent')}
              </span>
            </>
          )}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={t('auth.verifyEmail.dismiss')}
        className="text-muted hover:text-text p-1 -m-1 rounded-lg"
      >
        <X size={16} />
      </button>
    </div>
  );
}
