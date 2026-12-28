import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LogOut, Mail, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useAuth } from '@/features/auth/AuthContext';
import { signOutUser } from '@/features/auth/authService';

const THEMES: Theme[] = ['dark', 'light', 'system'];

export function ProfilePage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { preference, setPreference } = useReducedMotion();
  const { user, authEnabled } = useAuth();

  const lang = i18n.language.startsWith('pl') ? 'pl' : 'en';
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOutUser();
      navigate('/', { replace: true });
    } catch {
      setSigningOut(false);
    }
  }

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('profile.title')}
        </h1>
        <p className="text-muted mt-1">{t('profile.subtitle')}</p>
      </div>

      {/* Konto */}
      {authEnabled && user && (
        <Card className="space-y-4">
          <h2 className="font-display text-lg font-bold">
            {t('profile.account')}
          </h2>

          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg shrink-0">
              {(user.displayName?.[0] || user.email?.[0] || '?').toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium truncate">
                {user.displayName || t('auth.anonymous')}
              </p>
              <p className="text-sm text-muted flex items-center gap-1.5 truncate">
                <Mail size={13} />
                {user.email}
              </p>
            </div>
          </div>

          {user.emailVerified ? (
            <p className="flex items-center gap-1.5 text-xs text-success">
              <ShieldCheck size={14} />
              {t('profile.emailVerified')}
            </p>
          ) : (
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <ShieldAlert size={14} />
              {t('profile.emailNotVerified')}
            </p>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            <LogOut size={14} />
            {t('auth.signOut')}
          </Button>
        </Card>
      )}

      {!authEnabled && (
        <Card>
          <h2 className="font-display text-lg font-bold">
            {t('profile.account')}
          </h2>
          <p className="text-sm text-muted mt-1">{t('auth.demo.body')}</p>
        </Card>
      )}

      {/* Wygląd */}
      <Card className="space-y-4">
        <h2 className="font-display text-lg font-bold">
          {t('profile.appearance')}
        </h2>

        <div>
          <p className="text-sm font-medium mb-2">{t('profile.theme')}</p>
          <div className="grid grid-cols-3 gap-2">
            {THEMES.map((option) => {
              const labelKey = `profile.theme${
                option === 'dark'
                  ? 'Dark'
                  : option === 'light'
                    ? 'Light'
                    : 'System'
              }`;
              const active = theme === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTheme(option)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${
                    active
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted hover:text-text hover:bg-surface-2'
                  }`}
                >
                  {t(labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">{t('profile.language')}</p>
          <div className="grid grid-cols-2 gap-2">
            {(['pl', 'en'] as const).map((code) => {
              const label = code === 'pl' ? 'Polski' : 'English';
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => i18n.changeLanguage(code)}
                  className={`px-3 py-2 rounded-xl text-sm font-medium border transition-colors ${
                    active
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border text-muted hover:text-text hover:bg-surface-2'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Ruch */}
      <Card className="space-y-3">
        <h2 className="font-display text-lg font-bold">
          {t('profile.motion')}
        </h2>
        <p className="text-sm font-medium">{t('profile.reduceMotion')}</p>
        <p className="text-xs text-muted -mt-1">
          {t('profile.reduceMotionHint')}
        </p>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { value: null, key: 'profile.reduceMotionFollowSystem' },
              { value: true, key: 'profile.reduceMotionOn' },
              { value: false, key: 'profile.reduceMotionOff' }
            ] as const
          ).map(({ value, key }) => {
            const active = preference === value;
            return (
              <button
                key={String(value)}
                type="button"
                onClick={() => setPreference(value)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-muted hover:text-text hover:bg-surface-2'
                }`}
              >
                {t(key)}
              </button>
            );
          })}
        </div>
      </Card>

      <p className="text-xs text-muted pt-2">
        {t('profile.version')}: v0.2.0
      </p>
    </div>
  );
}
