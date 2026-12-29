import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Image as ImageIcon } from 'lucide-react';
import type { ExerciseMedia as ExerciseMediaType } from '../types';

interface ExerciseMediaProps {
  media: ExerciseMediaType;
  /** Nazwa ćwiczenia do alt-textu */
  alt: string;
  className?: string;
}

/**
 * Wyświetla multimedia ćwiczenia z priorytetem:
 * 1. Animacja (videoUrl) – pętla, wyciszona
 * 2. Zdjęcie (thumbnailUrl)
 * 3. Placeholder z ikoną
 *
 * Obsługuje błędy ładowania (fallback do placeholdera) i leniwe ładowanie.
 */
export function ExerciseMedia({
  media,
  alt,
  className = ''
}: ExerciseMediaProps) {
  const { t } = useTranslation();
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);

  const hasVideo = Boolean(media.videoUrl) && !videoError;
  const hasImage = Boolean(media.thumbnailUrl) && !imageError;

  return (
    <div
      className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-surface-2 border border-border ${className}`}
    >
      {hasVideo ? (
        <>
          <video
            src={media.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label={alt}
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-2 right-2 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] text-white/80 backdrop-blur-sm">
            MP4
          </div>
        </>
      ) : hasImage ? (
        <img
          src={media.thumbnailUrl}
          alt={alt}
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-muted gap-2 p-4 text-center">
          <ImageIcon size={32} strokeWidth={1.5} />
          <span className="text-xs">{t('exercises.media.placeholder')}</span>
        </div>
      )}

      {media.note && (
        <div className="absolute top-2 left-2 max-w-[80%] rounded-md bg-amber-500/90 px-2 py-1 text-[10px] font-medium text-black leading-tight">
          {media.note}
        </div>
      )}
    </div>
  );
}
