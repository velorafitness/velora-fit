import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card';
import { useTheme, type Theme } from '@/hooks/useTheme';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const THEMES: Theme[] = ['dark', 'light', 'system'];

export function ProfilePage() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { preference, setPreference } = useReducedMotion();

  const lang = i18n.language.startsWith('pl') ? 'pl' : 'en';

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
          {t('profile.title')}
        </h1>
        <p className="text-muted mt-1">{t('profile.subtitle')}</p>
      </div>

      <Card className="space-y-4">
        <h2 className="font-display text-lg font-bold">
          {t('profile.appearance')}
        </h2>

        {/* Motyw */}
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

        {/* Język */}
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

      <Card>
        <h2 className="font-display text-lg font-bold">
          {t('profile.account')}
        </h2>
        <p className="text-sm text-muted mt-1">
          {t('profile.accountHint')}
        </p>
      </Card>

      <p className="text-xs text-muted pt-2">
        {t('profile.version')}: v0.1.0
      </p>
    </div>
  );
}
