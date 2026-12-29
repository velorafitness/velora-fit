import { useState, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => Promise<void>;
  variant?: 'icon' | 'button';
}

export function FavoriteButton({
  isFavorite,
  onToggle,
  variant = 'icon'
}: FavoriteButtonProps) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState(false);

  async function handleClick(e: MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    setBusy(true);
    try {
      await onToggle();
    } finally {
      setBusy(false);
    }
  }

  const label = isFavorite
    ? t('favorites.remove')
    : t('favorites.add');

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={busy}
        aria-label={label}
        aria-pressed={isFavorite}
        className={`p-2 rounded-lg transition-colors ${
          isFavorite
            ? 'text-red-500 hover:text-red-400'
            : 'text-muted hover:text-red-400'
        } disabled:opacity-50`}
      >
        <Heart
          size={18}
          fill={isFavorite ? 'currentColor' : 'none'}
          strokeWidth={2}
        />
      </button>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={handleClick}
      disabled={busy}
      aria-pressed={isFavorite}
    >
      <Heart
        size={16}
        fill={isFavorite ? 'currentColor' : 'none'}
        className={isFavorite ? 'text-red-500' : ''}
      />
      {label}
    </Button>
  );
}
