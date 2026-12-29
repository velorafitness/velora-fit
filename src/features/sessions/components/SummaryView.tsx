import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FeelingPicker } from './FeelingPicker';
import { XP_REWARDS, type SessionFeeling, type SessionSet } from '../types';

interface SummaryViewProps {
  exerciseName: string;
  sets: SessionSet[];
  plannedSets: number;
  durationSeconds: number;
  saving: boolean;
  errorMessage: string | null;
  onSave: (feeling: SessionFeeling | undefined, note: string) => void;
  onDiscard: () => void;
}

export function SummaryView({
  exerciseName,
  sets,
  plannedSets,
  durationSeconds,
  saving,
  errorMessage,
  onSave,
  onDiscard
}: SummaryViewProps) {
  const { t } = useTranslation();
  const [feeling, setFeeling] = useState<SessionFeeling | undefined>(undefined);
  const [note, setNote] = useState('');

  const completedCount = sets.filter((s) => s.completed).length;
  const skippedCount = sets.filter((s) => s.skipped).length;
  const xpReward = XP_REWARDS['single-exercise'];

  const min = Math.floor(durationSeconds / 60);
  const sec = durationSeconds % 60;
  const durationLabel =
    min > 0 ? `${min} min ${sec}s` : `${sec}s`;

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto text-center">
          <span className="text-xs font-medium text-muted uppercase tracking-wider">
            {t('sessions.summary.header')}
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 space-y-6 animate-fade-up">
        {/* Hero */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/15 border border-success/40 mb-3">
            <CheckCircle2 size={32} className="text-success" />
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
            {t('sessions.summary.title')}
          </h1>
          <p className="text-muted mt-1 text-sm">{exerciseName}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {t('sessions.summary.duration')}
            </p>
            <p className="font-display text-xl font-extrabold tabular-nums mt-1">
              {durationLabel}
            </p>
          </Card>
          <Card className="text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">
              {t('sessions.summary.setsCompleted')}
            </p>
            <p className="font-display text-xl font-extrabold tabular-nums mt-1">
              {completedCount} / {plannedSets}
            </p>
            {skippedCount > 0 && (
              <p className="text-xs text-muted mt-0.5">
                {t('sessions.summary.skipped', { count: skippedCount })}
              </p>
            )}
          </Card>
        </div>

        {/* Sets detail */}
        {sets.length > 0 && (
          <Card>
            <p className="text-xs font-medium uppercase tracking-wider text-muted mb-3">
              {t('sessions.summary.setsDetail')}
            </p>
            <ul className="space-y-1.5">
              {sets.map((s) => (
                <li
                  key={s.setNumber}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-muted">
                    {t('sessions.summary.setNumber', { n: s.setNumber })}
                  </span>
                  <span
                    className={
                      s.completed
                        ? 'text-success font-medium'
                        : 'text-muted line-through'
                    }
                  >
                    {s.completed
                      ? `${s.durationSeconds}s`
                      : t('sessions.summary.skippedLabel')}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Feeling */}
        <Card className="space-y-3">
          <p className="text-sm font-medium">
            {t('sessions.summary.feelingQuestion')}
          </p>
          <FeelingPicker value={feeling} onChange={setFeeling} />
        </Card>

        {/* Note */}
        <Card className="space-y-2">
          <label
            htmlFor="session-note"
            className="block text-sm font-medium"
          >
            {t('sessions.summary.noteLabel')}
          </label>
          <textarea
            id="session-note"
            rows={3}
            maxLength={300}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t('sessions.summary.notePlaceholder')}
            className="w-full px-3 py-2.5 rounded-xl bg-surface-2 border border-border text-text placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 resize-none"
          />
        </Card>

        {/* XP hint */}
        <div className="rounded-xl bg-primary/10 border border-primary/30 p-3 text-sm text-center">
          <span className="font-medium text-primary">+{xpReward} XP</span>{' '}
          <span className="text-muted">
            {t('sessions.summary.xpHint')}
          </span>
        </div>

        {/* Error */}
        {errorMessage && (
          <div
            role="alert"
            className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400"
          >
            {errorMessage}
          </div>
        )}
      </main>

      <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)] space-y-2">
          <Button
            size="lg"
            className="w-full"
            onClick={() => onSave(feeling, note.trim())}
            disabled={saving}
          >
            <Save size={18} />
            {saving ? t('sessions.summary.saving') : t('sessions.summary.save')}
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="w-full"
            onClick={onDiscard}
            disabled={saving}
          >
            <X size={18} />
            {t('sessions.summary.discard')}
          </Button>
        </div>
      </footer>
    </div>
  );
}
