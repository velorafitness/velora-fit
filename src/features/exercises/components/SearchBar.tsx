import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const { t } = useTranslation();

  return (
    <div className="relative">
      <Search
        size={18}
        aria-hidden
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('exercises.search.placeholder')}
        aria-label={t('exercises.search.placeholder')}
        className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={t('exercises.search.clear')}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-muted hover:text-text hover:bg-surface-2 transition-colors"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
