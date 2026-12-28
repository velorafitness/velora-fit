import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';
import { VeloraLogo } from '@/components/brand/VeloraLogo';

export function TopBar() {
  const { i18n } = useTranslation();

  const toggleLang = () => {
    const next = i18n.language === 'pl' ? 'en' : 'pl';
    i18n.changeLanguage(next);
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-bg/80 backdrop-blur-xl px-4 md:px-8 py-3">
      {/* Mobile: logo. Desktop: pusty placeholder po lewej */}
      <div className="md:hidden">
        <VeloraLogo size="sm" />
      </div>
      <div className="hidden md:block" />

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Zmień język / Change language"
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <Globe size={16} />
          {i18n.language.toUpperCase()}
        </button>
      </div>
    </header>
  );
}
