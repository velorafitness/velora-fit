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
            {isPaused && <>{t('sessions.player.paused')}</>}
          </div>

          <div className="w-8" aria-hidden />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 flex flex-col items-center justify-center gap-6">
        {/* Exercise name */}
        <div className="text-center">
          <h1 className="font-display text-xl md:text-2xl font-bold">
            {exerciseName}
          </h1>
          {isResting && currentSetIndex < setup.sets - 1 && (
            <p className="text-sm text-muted mt-1">
              {t('sessions.player.nextSet', {
                n: currentSetIndex + 2,
                total: setup.sets
              })}
            </p>
          )}
          {isWorking && (
            <p className="text-sm text-muted mt-1">
              {t('sessions.player.workingSet')}
            </p>
          )}
          {isPaused && (
            <p className="text-sm text-muted mt-1">
              {pausedFromWorking
                ? t('sessions.player.workingSet')
                : t('sessions.player.rest')}
            </p>
          )}
        </div>

        {/* Timer */}
        <TimerRing
          remaining={remaining}
          total={total}
          size={260}
          label={timerLabel}
          colorClass={timerColor}
        />

        {/* Meta */}
        <p className="text-xs text-muted text-center">
          {t('sessions.player.setsDone', {
            done: completedSetsCount,
            total: setup.sets
          })}
        </p>
      </main>

      {/* Footer controls */}
      <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
          <div className="grid grid-cols-2 gap-3">
            {isPaused ? (
              <>
                <Button size="lg" onClick={onResume}>
                  <Play size={18} />
                  {t('sessions.player.resume')}
                </Button>
                {pausedFromWorking ? (
                  <Button variant="outline" size="lg" onClick={onSkipSet}>
                    <SkipForward size={18} />
                    {t('sessions.player.skipSet')}
                  </Button>
                ) : (
                  <Button variant="outline" size="lg" onClick={onSkipRest}>
                    <ChevronRight size={18} />
                    {t('sessions.player.skipRest')}
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button variant="outline" size="lg" onClick={onPause}>
                  <Pause size={18} />
                  {t('sessions.player.pause')}
                </Button>
                {isWorking ? (
                  <Button variant="outline" size="lg" onClick={onSkipSet}>
                    <SkipForward size={18} />
                    {t('sessions.player.skipSet')}
                  </Button>
                ) : (
                  <Button variant="outline" size="lg" onClick={onSkipRest}>
                    <ChevronRight size={18} />
                    {t('sessions.player.skipRest')}
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
