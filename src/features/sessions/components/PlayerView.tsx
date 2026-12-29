import { useTranslation } from 'react-i18next';
import {
  X,
  Pause,
  Play,
  SkipForward,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { TimerRing } from './TimerRing';
import type { SessionSetup } from '../types';
import type { PlayerPhase } from '../hooks/useSessionPlayer';

interface PlayerViewProps {
  phase: PlayerPhase;
  pausedFromPhase: 'working' | 'resting' | null;
  exerciseName: string;
  setup: SessionSetup;
  currentSetIndex: number;
  completedSetsCount: number;
  remaining: number;
  total: number;
  onPause: () => void;
  onResume: () => void;
  onSkipSet: () => void;
  onSkipRest: () => void;
  onEnd: () => void;
}

export function PlayerView({
  phase,
  pausedFromPhase,
  exerciseName,
  setup,
  currentSetIndex,
  completedSetsCount,
  remaining,
  total,
  onPause,
  onResume,
  onSkipSet,
  onSkipRest,
  onEnd
}: PlayerViewProps) {
  const { t } = useTranslation();

  const isWorking = phase === 'working';
  const isResting = phase === 'resting';
  const isPaused = phase === 'paused';
  const pausedFromWorking = isPaused && pausedFromPhase === 'working';
  const pausedFromResting = isPaused && pausedFromPhase === 'resting';

  const timerColor = isResting
    ? 'stroke-success'
    : isPaused
      ? 'stroke-muted'
      : 'stroke-primary';

  const timerLabel = isResting
    ? t('sessions.player.restLabel')
    : isPaused
      ? t('sessions.player.pausedLabel')
      : t('sessions.player.setLabel');

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {/* Top bar */}
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onEnd}
            aria-label={t('sessions.player.end')}
            className="p-2 -m-2 rounded-lg text-muted hover:text-red-400 hover:bg-surface-2 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="text-xs font-medium text-muted tabular-nums">
            {isWorking && (
              <>
                {t('sessions.player.set')} {currentSetIndex + 1} / {setup.sets}
              </>
            )}
            {isResting && <>{t('sessions.player.rest')}</>}
            {isPaused && <>{t('sessions.player.paused')}</
