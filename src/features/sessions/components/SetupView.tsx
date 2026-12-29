import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Minus, Plus, Play } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  DURATION_MAX,
  DURATION_MIN,
  REST_MAX,
  REST_MIN,
  SETS_MAX,
  SETS_MIN,
  type SessionSetup
} from '../types';

interface SetupViewProps {
  exerciseName: string;
  initialSetup: SessionSetup;
  onStart: (setup: SessionSetup) => void;
  onCancel: () => void;
}

export function SetupView({
  exerciseName,
  initialSetup,
  onStart,
  onCancel
}: SetupViewProps) {
  const { t } = useTranslation();
  const [setup, setSetup] = useState<SessionSetup>(initialSetup);

  const update = (patch: Partial<SessionSetup>) =>
    setSetup((s) => ({ ...s, ...patch }));

  const adjustSets = (delta: number) =>
    update({
      sets: Math.min(SETS_MAX, Math.max(SETS_MIN, setup.sets + delta))
    });

  const adjustDuration = (delta: number) =>
    update({
      durationSeconds: Math.min(
        DURATION_MAX,
        Math.max(DURATION_MIN, setup.durationSeconds + delta)
      )
    });

  const adjustRest = (delta: number) =>
    update({
      restSeconds: Math.min(
        REST_MAX,
        Math.max(REST_MIN, setup.restSeconds + delta)
      )
    });

  const totalSeconds =
    setup.sets * setup.durationSeconds +
    (setup.sets - 1) * setup.restSeconds;
  const totalMin = Math.floor(totalSeconds / 60);
  const totalSec = totalSeconds % 60;

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onCancel}
            aria-label={t('sessions.setup.cancel')}
            className="text-sm text-muted hover:text-text transition-colors"
          >
            {t('sessions.setup.cancel')}
          </button>
          <span className="text-xs font-medium text-muted uppercase tracking-wider">
            {t('sessions.setup.header')}
          </span>
          <div className="w-12" aria-hidden />
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 space-y-6 animate-fade-up">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {t('sessions.setup.eyebrow')}
          </p>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-2">
            {t('sessions.setup.title')}
          </h1>
          <p className="text-muted mt-1 text-sm">{exerciseName}</p>
        </div>

        <div className="rounded-2xl bg-surface border border-border p-5 space-y-5">
          {/* Sets */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">
                {t('sessions.setup.sets')}
              </label>
              <span className="text-xs text-muted">
                {SETS_MIN}–{SETS_MAX}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => adjustSets(-1)}
                disabled={setup.sets <= SETS_MIN}
                aria-label={t('sessions.setup.decrease')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Minus size={18} />
              </button>
              <div className="flex-1 text-center">
                <span className="font-display text-3xl font-extrabold tabular-nums">
                  {setup.sets}
                </span>
              </div>
              <button
                type="button"
                onClick={() => adjustSets(1)}
                disabled={setup.sets >= SETS_MAX}
                aria-label={t('sessions.setup.increase')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Duration */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">
                {t('sessions.setup.duration')}
              </label>
              <span className="text-xs text-muted">
                {DURATION_MIN}–{DURATION_MAX}s
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => adjustDuration(-5)}
                disabled={setup.durationSeconds <= DURATION_MIN}
                aria-label={t('sessions.setup.decrease')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Minus size={18} />
              </button>
              <div className="flex-1 text-center">
                <span className="font-display text-3xl font-extrabold tabular-nums">
                  {setup.durationSeconds}
                </span>
                <span className="text-sm text-muted ml-1">s</span>
              </div>
              <button
                type="button"
                onClick={() => adjustDuration(5)}
                disabled={setup.durationSeconds >= DURATION_MAX}
                aria-label={t('sessions.setup.increase')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Rest */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">
                {t('sessions.setup.rest')}
              </label>
              <span className="text-xs text-muted">
                {REST_MIN}–{REST_MAX}s
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => adjustRest(-5)}
                disabled={setup.restSeconds <= REST_MIN}
                aria-label={t('sessions.setup.decrease')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Minus size={18} />
              </button>
              <div className="flex-1 text-center">
                <span className="font-display text-3xl font-extrabold tabular-nums">
                  {setup.restSeconds}
                </span>
                <span className="text-sm text-muted ml-1">s</span>
              </div>
              <button
                type="button"
                onClick={() => adjustRest(5)}
                disabled={setup.restSeconds >= REST_MAX}
                aria-label={t('sessions.setup.increase')}
                className="p-3 rounded-xl bg-surface-2 hover:bg-surface-2/80 text-text transition-colors disabled:opacity-40 disabled:pointer-events-none"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Total */}
          <div className="pt-4 border-t border-border flex items-center justify-between text-sm">
            <span className="text-muted">
              {t('sessions.setup.estimatedTime')}
            </span>
            <span className="text-text font-semibold tabular-nums">
              {totalMin > 0 && `${totalMin} min `}
              {totalSec}s
            </span>
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
          <Button
            size="lg"
            className="w-full"
            onClick={() => onStart(setup)}
          >
            <Play size={18} />
            {t('sessions.setup.start')}
          </Button>
        </div>
      </footer>
    </div>
  );
}
