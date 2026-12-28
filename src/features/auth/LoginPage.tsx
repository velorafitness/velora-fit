import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from 'lucide-react';
import { AuthLayout } from './AuthLayout';
import { GoogleSignInButton } from './GoogleSignInButton';
import { Button } from '@/components/ui/Button';
import { signInWithEmail } from './authService';
import { mapAuthError } from './authErrors';
import { useAuth } from './AuthContext';

export function LoginPage() {
  const { t } = useTranslation();
  const { authEnabled } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await signInWithEmail(email.trim(), password);
      // PublicOnlyRoute przejmie przekierowanie po zmianie stanu auth.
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
        <Link to="/dashboard" className="inline-block mt-5">
          <Button>
            <ArrowLeft size={16} />
            {t('landing.start')}
          </Button>
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium mb-1.5"
          >
            {t('auth.login.email')}
          </label>
          <div className="relative">
            <Mail
              size={16}
              aria-hidden
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
            <input
              id="login-email"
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

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="login-password" className="text-sm font-medium">
              {t('auth.login.password')}
            </label>
            <Link
              to="/reset"
              className="text-xs text-primary hover:underline"
            >
              {t('auth.login.forgotPassword')}
            </Link>
          </div>
          <div className="relative">
            <Lock
              size={16}
              aria-hidden
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Ukryj hasło' : 'Pokaż hasło'}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted hover:text-text hover:bg-surface transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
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
          {submitting ? t('auth.login.submitting') : t('auth.login.submit')}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-border" />
        <span className="uppercase tracking-wider">{t('auth.login.or')}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <GoogleSignInButton labelKey="auth.login.google" />

      <p className="text-center text-sm text-muted mt-6">
        {t('auth.login.noAccount')}{' '}
        <Link
          to="/register"
          className="text-primary font-medium hover:underline"
        >
          {t('auth.login.createAccount')}
        </Link>
      </p>
    </AuthLayout>
  );
}
