import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from './AuthLayout';
import { Button } from '@/components/ui/Button';
import { sendPasswordReset } from './authService';
import { mapAuthError } from './authErrors';
import { useAuth } from './AuthContext';

export function ResetPasswordPage() {
  const { t } = useTranslation();
  const { authEnabled } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await sendPasswordReset(email.trim());
      setSent(true);
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setSubmitting(false);
    }
  }

  if (!authEnabled) {
    return (
      <AuthLayout title={t('auth.demo.title')}>
        <p className="text-sm text-muted">{t('auth.demo.body')}</p>
        <Link to="/" className="inline-block mt-5">
          <Button>
            <ArrowLeft size={16} />
            {t('auth.reset.backToLogin')}
          </Button>
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={t('auth.reset.title')}
      subtitle={t('auth.reset.subtitle')}
    >
      {sent ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-xl bg-success/10 border border-success/30 p-4">
            <CheckCircle2
              size={20}
              className="text-success shrink-0 mt-0.5"
              aria-hidden
            />
            <p className="text-sm text-text">{t('auth.reset.success')}</p>
          </div>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <ArrowLeft size={14} />
            {t('auth.reset.backToLogin')}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="reset-email"
              className="block text-sm font-medium mb-1.5"
            >
              {t('auth.reset.email')}
            </label>
            <div className="relative">
              <Mail
                size={16}
                aria-hidden
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                placeholder="ty@example.com"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400"
            >
              {t(error)}
            </div>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={submitting}
          >
            {submitting
              ? t('auth.reset.submitting')
              : t('auth.reset.submit')}
          </Button>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline mt-2"
          >
            <ArrowLeft size={14} />
            {t('auth.reset.backToLogin')}
          </Link>
        </form>
      )}
    </AuthLayout>
  );
}
