import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { LoadingScreen } from '@/components/routing/LoadingScreen';
import { useAuth } from '@/features/auth/AuthContext';
import { getExerciseById } from '@/features/exercises/data';
import { SetupView } from './components/SetupView';
import { PlayerView } from './components/PlayerView';
import { SummaryView } from './components/SummaryView';
import { useSessionPlayer } from './hooks/useSessionPlayer';
import { saveSession, type SavedSessionResult } from './sessionService';
import { getLevelName, getNextLevel } from './xp';
import { defaultSetup, type SessionFeeling, type SessionSetup } from './types';

type FlowPhase = 'setup' | 'player' | 'summary' | 'saved';

export function SessionFlowPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { exerciseId } = useParams<{ exerciseId: string }>();
  const { user, authEnabled, loading: authLoading } = useAuth();

  const exercise = exerciseId ? getExerciseById(exerciseId) : undefined;

  const [flowPhase, setFlowPhase] = useState<FlowPhase>('setup');
  const [setup, setSetup] = useState<SessionSetup | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedResult, setSavedResult] = useState<SavedSessionResult | null>(
    null
  );

  // Session player hook — initialized with a placeholder setup.
  // Real setup is applied via `reset` when user clicks Start.
  const placeholderSetup =
    setup ??
    defaultSetup(exerciseId ?? '', exercise?.estimatedDuration ?? 45);

  const player = useSessionPlayer(placeholderSetup);

  // ─── Guards ────────────────────────────────────────────────────

  if (authLoading) return <LoadingScreen />;

  if (!authEnabled || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
        <p className="text-muted mb-6">{t('auth.demo.body')}</p>
        <Link to="/discover">
          <Button>
            <ArrowLeft size={16} />
            {t('sessions.backToLibrary')}
          </Button>
        </Link>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-bg px-6 text-center">
        <p className="font-display text-xl font-bold mb-2">
          {t('sessions.notFound.title')}
        </p>
        <p className="text-muted mb-6 text-sm">
          {t('sessions.notFound.body')}
        </p>
        <Link to="/discover">
          <Button>
            <ArrowLeft size={16} />
            {t('sessions.backToLibrary')}
          </Button>
        </Link>
      </div>
    );
  }

  // ─── Setup handlers ────────────────────────────────────────────

  function handleStart(newSetup: SessionSetup) {
    setSetup(newSetup);
    player.reset(newSetup);
    // Reset → idle, but we want to start immediately
    // Use a small delay to let state settle, then start
    setTimeout(() => {
      // Trigger start via dispatch
      player.start();
      setFlowPhase('player');
    }, 0);
  }

  function handleCancelSetup() {
    navigate(`/exercises/${exercise!.id}`);
  }

  // ─── Player handlers ───────────────────────────────────────────

  function handleEndSession() {
    player.end();
    // After end, phase becomes 'summary' — flowPhase should also switch
    setFlowPhase('summary');
  }

  // ─── Summary handlers ──────────────────────────────────────────

  async function handleSave(feeling: SessionFeeling | undefined, note: string) {
    if (!user || !setup || !exercise) return;

    const state = player.state;
    const startedAtMs = state.startedAt || Date.now();
    const endedAtMs = state.endedAt || Date.now();

    setSaving(true);
    setSaveError(null);

    try {
      const result = await saveSession({
        uid: user.uid,
        exerciseId: exercise.id,
        startedAt: new Date(startedAtMs),
        completedAt: new Date(endedAtMs),
        sets: state.completedSets,
        feeling,
        note: note || undefined
      });
      setSavedResult(result);
      setFlowPhase('saved');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[Session] save failed:', err);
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

  function handleDiscard() {
    navigate(`/exercises/${exercise!.id}`);
  }

  // ─── Render ────────────────────────────────────────────────────

  if (flowPhase === 'setup' || !setup) {
    return (
      <SetupView
        exerciseName={exercise.name.pl}
        initialSetup={defaultSetup(
          exercise.id,
          exercise.estimatedDuration ?? 45
        )}
        onStart={handleStart}
        onCancel={handleCancelSetup}
      />
    );
  }

  if (flowPhase === 'player') {
    return (
      <PlayerView
        phase={player.state.phase}
        pausedFromPhase={player.state.pausedFromPhase}
        exerciseName={exercise.name.pl}
        setup={setup}
        currentSetIndex={player.state.currentSetIndex}
        completedSetsCount={
          player.state.completedSets.filter((s) => s.completed).length
        }
        remaining={player.remaining}
        total={player.total}
        onPause={player.pause}
        onResume={player.resume}
        onSkipSet={player.skipSet}
        onSkipRest={player.skipRest}
        onEnd={handleEndSession}
      />
    );
  }

  if (flowPhase === 'summary') {
    const state = player.state;
    const startedAtMs = state.startedAt || Date.now();
    const endedAtMs = state.endedAt || Date.now();
    const durationSeconds = Math.max(
      0,
      Math.round((endedAtMs - startedAtMs) / 1000)
    );

    return (
      <SummaryView
        exerciseName={exercise.name.pl}
        sets={state.completedSets}
        plannedSets={setup.sets}
        durationSeconds={durationSeconds}
        saving={saving}
        errorMessage={saveError}
        onSave={handleSave}
        onDiscard={handleDiscard}
      />
    );
  }

  // saved
  const result = savedResult;
  const nextLevel = result ? getNextLevel(result.newXp) : null;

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

          {result && (
            <>
              <div className="rounded-2xl bg-primary/10 border border-primary/30 p-5 text-center space-y-1">
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {t('sessions.saved.xpEarned')}
                </p>
                <p className="font-display text-3xl font-extrabold text-primary tabular-nums">
                  +{result.awardedXp} XP
                </p>
              </div>

              {result.leveledUp && (
                <div className="rounded-2xl bg-surface border border-primary/40 p-5 text-center space-y-2">
                  <Sparkles
                    size={20}
                    className="text-primary mx-auto"
                    aria-hidden
                  />
                  <p className="text-xs font-medium uppercase tracking-wider text-primary">
                    {t('sessions.saved.levelUp')}
                  </p>
                  <p className="font-display text-xl font-extrabold">
                    {t('sessions.saved.levelPrefix')} {result.newLevel}:{' '}
                    {getLevelName(result.newLevel)}
                  </p>
                </div>
              )}

              {!result.leveledUp && nextLevel && (
                <Card className="text-center">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted">
                    {t('sessions.saved.totalXp')}
                  </p>
                  <p className="font-display text-2xl font-extrabold tabular-nums mt-1">
                    {result.newXp} XP
                  </p>
                  <p className="text-xs text-muted mt-1">
                    {t('sessions.saved.nextLevelAt', {
                      xp: nextLevel.minXp,
                      name: nextLevel.name
                    })}
                  </p>
                </Card>
              )}
            </>
          )}

          <div className="space-y-2 pt-2">
            <Link to="/dashboard" className="block">
              <Button size="lg" className="w-full">
                {t('sessions.saved.goDashboard')}
              </Button>
            </Link>
            <Link to="/discover" className="block">
              <Button size="lg" variant="outline" className="w-full">
                {t('sessions.saved.goLibrary')}
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
