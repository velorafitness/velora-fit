import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  X,
  Pause,
  Play,
  SkipForward,
  ChevronRight,
  Save
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { LoadingScreen } from '@/components/routing/LoadingScreen';
import { useAuth } from '@/features/auth/AuthContext';
import { CATALOG_50 } from '@/features/exercises/data/catalog50';
import { getPlanById } from '@/features/plans/data';
import { TimerRing } from './components/TimerRing';
import { FeelingPicker } from './components/FeelingPicker';
import { useWorkoutPlayer } from './hooks/useWorkoutPlayer';
import { saveMultiSession, type SavedSessionResult } from './sessionService';
import { getLevelName, getNextLevel } from './xp';
import type {
  SessionFeeling,
  SessionExercise,
  WorkoutCompletedSet,
  WorkoutSetup
} from './types';

const EXERCISE_MAP = new Map(CATALOG_50.map((e) => [e.id, e]));

function getExerciseName(id: string): string {
  return EXERCISE_MAP.get(id)?.namePl ?? id;
}

function buildSessionExercises(
  completedSets: WorkoutCompletedSet[],
  setup: WorkoutSetup
): SessionExercise[] {
  const byId = new Map<string, SessionExercise['sets']>();
  for (const s of completedSets) {
    if (!byId.has(s.exerciseId)) byId.set(s.exerciseId, []);
    byId.get(s.exerciseId)!.push({
      setNumber: s.setNumber,
      durationSeconds: s.durationSeconds,
      completed: s.completed,
      skipped: s.skipped
    });
  }
  const result: SessionExercise[] = [];
  for (const ex of setup.exercises) {
    const sets = byId.get(ex.exerciseId);
    if (sets && sets.some((s) => s.completed)) {
      result.push({ exerciseId: ex.exerciseId, sets });
    }
  }
  return result;
}

function computeXp(exercisesCount: number): number {
  if (exercisesCount === 0) return 0;
  return 5 * exercisesCount + 5;
}

export function WorkoutFlowPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { planId } = useParams<{ planId: string }>();
  const { user, authEnabled, loading: authLoading } = useAuth();

  const plan = planId ? getPlanById(planId) : undefined;

  const setup: WorkoutSetup = useMemo(
    () => ({
      planId: plan?.id,
      exercises: plan?.exercises ?? [],
      transitionSeconds: plan?.transitionSeconds ?? 10
    }),
    [plan]
  );

  const player = useWorkoutPlayer(setup);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedResult, setSavedResult] = useState<SavedSessionResult | null>(
    null
  );
  const [feeling, setFeeling] = useState<SessionFeeling | undefined>(undefined);
  const [note, setNote] = useState('');

  const sessionExercises = useMemo(
    () => buildSessionExercises(player.state.completedSets, setup),
    [player.state.completedSets, setup]
  );

  const xpReward = computeXp(sessionExercises.length);

  // ─── Guards ────────────────────────────────────────────────────

  if (authLoading) return <LoadingScreen />;

  if (!authEnabled || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
        <p className="text-muted mb-6">{t('auth.demo.body')}</p>
        <Link to="/workouts">
          <Button>
            <ArrowLeft size={16} />
            {t('sessions.backToWorkouts')}
          </Button>
        </Link>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
        <p className="font-display text-xl font-bold mb-2">
          {t('sessions.planNotFound.title')}
        </p>
        <p className="text-muted mb-6 text-sm">
          {t('sessions.planNotFound.body')}
        </p>
        <Link to="/workouts">
          <Button>
            <ArrowLeft size={16} />
            {t('sessions.backToWorkouts')}
          </Button>
        </Link>
      </div>
    );
  }

  const phase = player.state.phase;

  // ─── SAVED SCREEN ──────────────────────────────────────────────

  if (savedResult) {
    const nextLevel = getNextLevel(savedResult.newXp);
    return (
      <div className="min-h-screen flex flex-col bg-bg">
        <main className="flex-1 flex items-center justify-center px-6 py-8 animate-fade-up">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/15 border border-success/40 mb-4">
                <CheckCircle2 size={32} className="text-success" />
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
                {t('sessions.saved.title')}
              </h1>
              <p className="text-muted mt-1 text-sm">
                {t('sessions.saved.subtitle')}
              </p>
            </div>

            <div className="rounded-2xl bg-primary/10 border border-primary/30 p-5 text-center space-y-1">
              <p className="text-xs font-medium uppercase tracking-wider text-primary">
                {t('sessions.saved.xpEarned')}
              </p>
              <p className="font-display text-3xl font-extrabold text-primary tabular-nums">
                +{savedResult.awardedXp} XP
              </p>
            </div>

            {savedResult.leveledUp ? (
              <div className="rounded-2xl bg-surface border border-primary/40 p-5 text-center space-y-2">
                <Sparkles size={20} className="text-primary mx-auto" aria-hidden />
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {t('sessions.saved.levelUp')}
                </p>
                <p className="font-display text-xl font-extrabold">
                  {t('sessions.saved.levelPrefix')} {savedResult.newLevel}:{' '}
                  {getLevelName(savedResult.newLevel)}
                </p>
              </div>
            ) : (
              nextLevel && (
                <Card className="text-center">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    {t('sessions.saved.totalXp')}
                  </p>
                  <p className="font-display text-2xl font-extrabold tabular-nums mt-1">
                    {savedResult.newXp} XP
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {t('sessions.saved.nextLevelAt', {
                      xp: nextLevel.minXp,
                      name: nextLevel.name
                    })}
                  </p>
                </Card>
              )
            )}

            <div className="space-y-2 pt-2">
              <Link to="/dashboard" className="block">
                <Button size="lg" className="w-full">
                  {t('sessions.saved.goDashboard')}
                </Button>
              </Link>
              <Link to="/workouts" className="block">
                <Button size="lg" variant="outline" className="w-full">
                  {t('sessions.saved.goWorkouts')}
                </Button>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ─── SUMMARY SCREEN ────────────────────────────────────────────

  if (phase === 'completed') {
    const startedAt = player.state.startedAt || Date.now();
    const endedAt = player.state.endedAt || Date.now();
    const durationSeconds = Math.max(
      0,
      Math.round((endedAt - startedAt) / 1000)
    );

    const min = Math.floor(durationSeconds / 60);
    const sec = durationSeconds % 60;
    const durationLabel = min > 0 ? `${min} min ${sec}s` : `${sec}s`;

    async function handleSave() {
      if (!user) return;
      setSaving(true);
      setSaveError(null);
      try {
        const result = await saveMultiSession({
          uid: user.uid,
          planId: plan!.id,
          startedAt: new Date(startedAt),
          completedAt: new Date(endedAt),
          exercises: sessionExercises,
          feeling,
          note: note.trim() || undefined
        });
        setSavedResult(result);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[Workout] save failed:', err);
        const code = (err as { code?: string })?.code;
        if (code === 'firestore-not-configured') {
          setSaveError(t('sessions.errors.firestoreNotConfigured'));
        } else if (code === 'permission-denied') {
          setSaveError(t('sessions.errors.permissionDenied'));
        } else {
          setSaveError(t('sessions.errors.generic'));
        }
        setSaving(false);
      }
    }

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
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/15 border border-success/40 mb-3">
              <CheckCircle2 size={32} className="text-success" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight">
              {plan.name.pl}
            </h1>
            <p className="text-muted mt-1 text-sm">
              {t('sessions.multi.summary.title')}
            </p>
          </div>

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
                {t('sessions.multi.summary.exercises')}
              </p>
              <p className="font-display text-xl font-extrabold tabular-nums mt-1">
                {sessionExercises.length}
              </p>
            </Card>
          </div>

          {sessionExercises.length > 0 && (
            <Card>
              <p className="text-xs font-medium uppercase tracking-wider text-muted mb-3">
                {t('sessions.multi.summary.exercisesTitle')}
              </p>
              <ul className="space-y-2.5">
                {sessionExercises.map((ex) => {
                  const completedCount = ex.sets.filter((s) => s.completed).length;
                  const skippedCount = ex.sets.filter((s) => s.skipped).length;
                  return (
                    <li
                      key={ex.exerciseId}
                      className="flex items-start justify-between gap-3"
                    >
                      <span className="text-sm font-medium text-text truncate">
                        {getExerciseName(ex.exerciseId)}
                      </span>
                      <span className="text-xs text-muted whitespace-nowrap">
                        {completedCount} {t('sessions.multi.summary.setsDone')}
                        {skippedCount > 0 &&
                          ` · ${skippedCount} ${t('sessions.multi.summary.setsSkipped')}`}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}

          <Card className="space-y-3">
            <p className="text-sm font-medium">
              {t('sessions.summary.feelingQuestion')}
            </p>
            <FeelingPicker value={feeling} onChange={setFeeling} />
          </Card>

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

          <div className="rounded-xl bg-primary/10 border border-primary/30 p-3 text-sm text-center">
            <span className="font-medium text-primary">+{xpReward} XP</span>{' '}
            <span className="text-muted">
              {t('sessions.summary.xpHint')}
            </span>
          </div>

          {saveError && (
            <div
              role="alert"
              className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400"
            >
              {saveError}
            </div>
          )}
        </main>

        <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
          <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)] space-y-2">
            <Button
              size="lg"
              className="w-full"
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={18} />
              {saving
                ? t('sessions.summary.saving')
                : t('sessions.summary.save')}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full"
              onClick={() => navigate('/workouts')}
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

  // ─── IDLE / START SCREEN ───────────────────────────────────────

  if (phase === 'idle') {
    return (
      <div className="min-h-screen flex flex-col bg-bg">
        <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
          <div className="max-w-lg mx-auto flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/workouts')}
              aria-label={t('sessions.setup.cancel')}
              className="p-2 -m-2 rounded-lg text-muted hover:text-text hover:bg-surface-2 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <span className="text-xs font-medium text-muted uppercase tracking-wider">
              {t('sessions.multi.setup.header')}
            </span>
            <div className="w-8" aria-hidden />
          </div>
        </header>

        <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 space-y-6 animate-fade-up">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {t('sessions.multi.setup.eyebrow')}
            </p>
            <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-2">
              {plan.name.pl}
            </h1>
            <p className="text-muted mt-2 text-sm">{plan.description.pl}</p>
          </div>

          <Card>
            <p className="text-xs font-medium uppercase tracking-wider text-muted mb-3">
              {t('sessions.multi.setup.planTitle')}
            </p>
            <ul className="space-y-2">
              {plan.exercises.map((ex, i) => (
                <li
                  key={ex.exerciseId}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="text-xs text-muted tabular-nums w-5">
                    {i + 1}.
                  </span>
                  <span className="text-text flex-1 truncate">
                    {getExerciseName(ex.exerciseId)}
                  </span>
                  <span className="text-xs text-muted whitespace-nowrap">
                    {ex.sets} × {ex.durationSeconds}s
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-sm">
              <span className="text-muted">
                {t('sessions.setup.estimatedTime')}
              </span>
              <span className="text-text font-semibold tabular-nums">
                ~{plan.estimatedDurationMinutes}{' '}
                {t('plans.card.minutesShort')}
              </span>
            </div>
          </Card>

          <p className="text-xs text-muted text-center">
            {t('sessions.multi.setup.hint')}
          </p>
        </main>

        <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
          <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
            <Button size="lg" className="w-full" onClick={player.start}>
              <Play size={18} />
              {t('sessions.multi.setup.start')}
            </Button>
          </div>
        </footer>
      </div>
    );
  }

  // ─── TRANSITION SCREEN ─────────────────────────────────────────

  if (phase === 'transition' || (phase === 'paused' && player.state.pausedFromPhase === 'transition')) {
    const isPaused = phase === 'paused';
    const nextEx = player.currentExercise;
    if (!nextEx) return <LoadingScreen />;

    return (
      <div className="min-h-screen flex flex-col bg-bg">
        <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
          <div className="max-w-lg mx-auto flex items-center justify-between">
            <button
              type="button"
              onClick={player.end}
              aria-label={t('sessions.player.end')}
              className="p-2 -m-2 rounded-lg text-muted hover:text-red-400 hover:bg-surface-2 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="text-xs font-medium text-muted">
              {t('sessions.multi.transition.header')}
            </div>
            <div className="w-8" aria-hidden />
          </div>
        </header>

        <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 flex flex-col items-center justify-center gap-6">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              {t('sessions.multi.transition.title')}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">
              {getExerciseName(nextEx.exerciseId)}
            </h1>
            <p className="text-muted mt-2 text-sm">
              {nextEx.sets} × {nextEx.durationSeconds}s ·{' '}
              {nextEx.restSeconds}s {t('sessions.multi.transition.rest')}
            </p>
          </div>

          <TimerRing
            remaining={player.remaining}
            total={player.total}
            size={200}
            label={
              isPaused
                ? t('sessions.player.pausedLabel')
                : t('sessions.multi.transition.label')
            }
            colorClass={isPaused ? 'stroke-muted' : 'stroke-primary'}
          />

          <p className="text-xs text-muted text-center">
            {t('sessions.multi.transition.exerciseCount', {
              current: player.exercisesProgress.current,
              total: player.exercisesProgress.total
            })}
          </p>
        </main>

        <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
          <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
            <div className="grid grid-cols-2 gap-3">
              {isPaused ? (
                <>
                  <Button size="lg" onClick={player.resume}>
                    <Play size={18} />
                    {t('sessions.player.resume')}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipTransition}
                  >
                    <ChevronRight size={18} />
                    {t('sessions.multi.transition.skip')}
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" size="lg" onClick={player.pause}>
                    <Pause size={18} />
                    {t('sessions.player.pause')}
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipTransition}
                  >
                    <ChevronRight size={18} />
                    {t('sessions.multi.transition.skip')}
                  </Button>
                </>
              )}
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // ─── ACTIVE PLAYER (working / resting / paused) ────────────────

  const currentEx = player.currentExercise;
  if (!currentEx) return <LoadingScreen />;

  const isWorking = phase === 'working';
  const isResting = phase === 'resting';
  const isPaused = phase === 'paused';
  const pausedFromWorking =
    isPaused && player.state.pausedFromPhase === 'working';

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
      <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={player.end}
            aria-label={t('sessions.player.end')}
            className="p-2 -m-2 rounded-lg text-muted hover:text-red-400 hover:bg-surface-2 transition-colors"
          >
            <X size={20} />
          </button>
          <div className="text-xs font-medium text-muted tabular-nums">
            {t('sessions.multi.player.exerciseOf', {
              current: player.exercisesProgress.current,
              total: player.exercisesProgress.total
            })}
          </div>
          <div className="w-8" aria-hidden />
        </div>
      </header>

      <main className="flex-1 max-w-lg mx-auto w-full px-6 py-8 flex flex-col items-center justify-center gap-6">
        <div className="text-center">
          <h1 className="font-display text-xl md:text-2xl font-bold">
            {getExerciseName(currentEx.exerciseId)}
          </h1>
          <div className="text-sm text-muted mt-1">
            {isWorking &&
              t('sessions.player.set') +
                ' ' +
                (player.state.currentSetIndex + 1) +
                ' / ' +
                currentEx.sets}
            {isResting && t('sessions.player.rest')}
            {isPaused &&
              (pausedFromWorking
                ? t('sessions.player.set') +
                  ' ' +
                  (player.state.currentSetIndex + 1) +
                  ' / ' +
                  currentEx.sets
                : t('sessions.player.rest'))}
          </div>
        </div>

        <TimerRing
          remaining={player.remaining}
          total={player.total}
          size={260}
          label={timerLabel}
          colorClass={timerColor}
        />

        <p className="text-xs text-muted text-center">
          {t('sessions.player.setsDone', {
            done: player.setsProgress.completed,
            total: player.setsProgress.total
          })}
        </p>
      </main>

      <footer className="sticky bottom-0 z-30 bg-bg/95 backdrop-blur-xl border-t border-border">
        <div className="max-w-lg mx-auto px-6 py-4 pb-[max(env(safe-area-inset-bottom),16px)]">
          <div className="grid grid-cols-2 gap-3">
            {isPaused ? (
              <>
                <Button size="lg" onClick={player.resume}>
                  <Play size={18} />
                  {t('sessions.player.resume')}
                </Button>
                {pausedFromWorking ? (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipSet}
                  >
                    <SkipForward size={18} />
                    {t('sessions.player.skipSet')}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipRest}
                  >
                    <ChevronRight size={18} />
                    {t('sessions.player.skipRest')}
                  </Button>
                )}
              </>
            ) : (
              <>
                <Button variant="outline" size="lg" onClick={player.pause}>
                  <Pause size={18} />
                  {t('sessions.player.pause')}
                </Button>
                {isWorking ? (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipSet}
                  >
                    <SkipForward size={18} />
                    {t('sessions.player.skipSet')}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={player.skipRest}
                  >
                    <ChevronRight size={18} />
                    {t('sessions.player.skipRest')}
                  </Button>
                )}
              </>
            )}
          </div>
          <button
            type="button"
            onClick={player.skipExercise}
            className="mt-2 w-full text-center text-xs text-muted hover:text-text transition-colors py-1"
          >
            {t('sessions.multi.player.skipExercise')}
          </button>
        </div>
      </footer>
    </div>
  );
}
