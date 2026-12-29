import { useEffect, useMemo, useReducer } from 'react';
import { useTick } from './useTick';
import type {
  WorkoutCompletedSet,
  WorkoutExercise,
  WorkoutSetup
} from '../types';

// ─── State ───────────────────────────────────────────────────────

export type WorkoutPhase =
  | 'idle'
  | 'working'
  | 'resting'
  | 'transition'
  | 'paused'
  | 'completed';

export interface WorkoutPlayerState {
  phase: WorkoutPhase;
  setup: WorkoutSetup;
  currentExerciseIndex: number;
  currentSetIndex: number;
  completedSets: WorkoutCompletedSet[];
  startedAt: number;
  endTime: number;
  pausedFromPhase: 'working' | 'resting' | 'transition' | null;
  remainingAtPause: number;
  endedAt: number;
}

function initialState(setup: WorkoutSetup): WorkoutPlayerState {
  return {
    phase: 'idle',
    setup,
    currentExerciseIndex: 0,
    currentSetIndex: 0,
    completedSets: [],
    startedAt: 0,
    endTime: 0,
    pausedFromPhase: null,
    remainingAtPause: 0,
    endedAt: 0
  };
}

// ─── Actions ─────────────────────────────────────────────────────

type Action =
  | { type: 'START'; now: number }
  | { type: 'SET_COMPLETE'; now: number }
  | { type: 'REST_COMPLETE'; now: number }
  | { type: 'TRANSITION_COMPLETE'; now: number }
  | { type: 'PAUSE'; now: number }
  | { type: 'RESUME'; now: number }
  | { type: 'SKIP_SET'; now: number }
  | { type: 'SKIP_REST'; now: number }
  | { type: 'SKIP_EXERCISE'; now: number }
  | { type: 'SKIP_TRANSITION'; now: number }
  | { type: 'END_SESSION'; now: number }
  | { type: 'RESET'; setup: WorkoutSetup };

// ─── Reducer ─────────────────────────────────────────────────────

function reducer(
  state: WorkoutPlayerState,
  action: Action
): WorkoutPlayerState {
  switch (action.type) {
    case 'START': {
      if (state.phase !== 'idle') return state;
      const ex = state.setup.exercises[0];
      if (!ex) return state;
      return {
        ...state,
        phase: 'working',
        startedAt: action.now,
        endTime: action.now + ex.durationSeconds * 1000,
        currentExerciseIndex: 0,
        currentSetIndex: 0,
        completedSets: []
      };
    }

    case 'SET_COMPLETE': {
      if (state.phase !== 'working') return state;
      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;

      const newSet: WorkoutCompletedSet = {
        exerciseId: currentEx.exerciseId,
        setNumber: state.currentSetIndex + 1,
        durationSeconds: currentEx.durationSeconds,
        completed: true,
        skipped: false
      };
      const completedSets = [...state.completedSets, newSet];

      const isLastSet = state.currentSetIndex >= currentEx.sets - 1;
      const isLastExercise =
        state.currentExerciseIndex >= state.setup.exercises.length - 1;

      if (!isLastSet) {
        return {
          ...state,
          phase: 'resting',
          currentSetIndex: state.currentSetIndex + 1,
          completedSets,
          endTime: action.now + currentEx.restSeconds * 1000
        };
      }

      if (!isLastExercise) {
        return {
          ...state,
          phase: 'transition',
          currentExerciseIndex: state.currentExerciseIndex + 1,
          currentSetIndex: 0,
          completedSets,
          endTime: action.now + state.setup.transitionSeconds * 1000
        };
      }

      return {
        ...state,
        phase: 'completed',
        completedSets,
        endTime: 0,
        endedAt: action.now
      };
    }

    case 'REST_COMPLETE': {
      if (state.phase !== 'resting') return state;
      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;
      return {
        ...state,
        phase: 'working',
        endTime: action.now + currentEx.durationSeconds * 1000
      };
    }

    case 'TRANSITION_COMPLETE': {
      if (state.phase !== 'transition') return state;
      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;
      return {
        ...state,
        phase: 'working',
        endTime: action.now + currentEx.durationSeconds * 1000
      };
    }

    case 'PAUSE': {
      if (
        state.phase === 'idle' ||
        state.phase === 'paused' ||
        state.phase === 'completed'
      ) {
        return state;
      }
      const remaining = Math.max(
        0,
        Math.ceil((state.endTime - action.now) / 1000)
      );
      return {
        ...state,
        phase: 'paused',
        pausedFromPhase: state.phase,
        remainingAtPause: remaining,
        endTime: 0
      };
    }

    case 'RESUME': {
      if (state.phase !== 'paused') return state;
      return {
        ...state,
        phase: state.pausedFromPhase ?? 'working',
        endTime: action.now + state.remainingAtPause * 1000,
        pausedFromPhase: null,
        remainingAtPause: 0
      };
    }

    case 'SKIP_SET': {
      const isWorking = state.phase === 'working';
      const isPausedWorking =
        state.phase === 'paused' && state.pausedFromPhase === 'working';
      if (!isWorking && !isPausedWorking) return state;

      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;

      const newSet: WorkoutCompletedSet = {
        exerciseId: currentEx.exerciseId,
        setNumber: state.currentSetIndex + 1,
        durationSeconds: 0,
        completed: false,
        skipped: true
      };
      const completedSets = [...state.completedSets, newSet];

      const isLastSet = state.currentSetIndex >= currentEx.sets - 1;
      const isLastExercise =
        state.currentExerciseIndex >= state.setup.exercises.length - 1;

      if (!isLastSet) {
        return {
          ...state,
          phase: 'resting',
          currentSetIndex: state.currentSetIndex + 1,
          completedSets,
          pausedFromPhase: null,
          remainingAtPause: 0,
          endTime: action.now + currentEx.restSeconds * 1000
        };
      }

      if (!isLastExercise) {
        return {
          ...state,
          phase: 'transition',
          currentExerciseIndex: state.currentExerciseIndex + 1,
          currentSetIndex: 0,
          completedSets,
          pausedFromPhase: null,
          remainingAtPause: 0,
          endTime: action.now + state.setup.transitionSeconds * 1000
        };
      }

      return {
        ...state,
        phase: 'completed',
        completedSets,
        pausedFromPhase: null,
        remainingAtPause: 0,
        endTime: 0,
        endedAt: action.now
      };
    }

    case 'SKIP_REST': {
      const isResting = state.phase === 'resting';
      const isPausedResting =
        state.phase === 'paused' && state.pausedFromPhase === 'resting';
      if (!isResting && !isPausedResting) return state;

      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;

      return {
        ...state,
        phase: 'working',
        endTime: action.now + currentEx.durationSeconds * 1000,
        pausedFromPhase: null,
        remainingAtPause: 0
      };
    }

    case 'SKIP_EXERCISE': {
      const isWorking = state.phase === 'working';
      const isResting = state.phase === 'resting';
      const isPausedWorking =
        state.phase === 'paused' && state.pausedFromPhase === 'working';
      const isPausedResting =
        state.phase === 'paused' && state.pausedFromPhase === 'resting';

      if (
        !isWorking &&
        !isResting &&
        !isPausedWorking &&
        !isPausedResting
      ) {
        return state;
      }

      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;

      const wasWorking = isWorking || isPausedWorking;
      const startSet = wasWorking
        ? state.currentSetIndex + 1
        : state.currentSetIndex + 2;

      const newSets: WorkoutCompletedSet[] = [];
      for (let s = startSet; s <= currentEx.sets; s++) {
        newSets.push({
          exerciseId: currentEx.exerciseId,
          setNumber: s,
          durationSeconds: 0,
          completed: false,
          skipped: true
        });
      }

      const completedSets = [...state.completedSets, ...newSets];
      const isLastExercise =
        state.currentExerciseIndex >= state.setup.exercises.length - 1;

      if (!isLastExercise) {
        return {
          ...state,
          phase: 'transition',
          currentExerciseIndex: state.currentExerciseIndex + 1,
          currentSetIndex: 0,
          completedSets,
          pausedFromPhase: null,
          remainingAtPause: 0,
          endTime: action.now + state.setup.transitionSeconds * 1000
        };
      }

      return {
        ...state,
        phase: 'completed',
        completedSets,
        pausedFromPhase: null,
        remainingAtPause: 0,
        endTime: 0,
        endedAt: action.now
      };
    }

    case 'SKIP_TRANSITION': {
      if (state.phase !== 'transition') return state;
      const currentEx = state.setup.exercises[state.currentExerciseIndex];
      if (!currentEx) return state;
      return {
        ...state,
        phase: 'working',
        endTime: action.now + currentEx.durationSeconds * 1000
      };
    }

    case 'END_SESSION': {
      if (state.phase === 'idle' || state.phase === 'completed') return state;
      return {
        ...state,
        phase: 'completed',
        endTime: 0,
        pausedFromPhase: null,
        remainingAtPause: 0,
        endedAt: action.now
      };
    }

    case 'RESET': {
      return initialState(action.setup);
    }

    default:
      return state;
  }
}

// ─── Hook ────────────────────────────────────────────────────────

export interface WorkoutPlayerApi {
  state: WorkoutPlayerState;
  remaining: number;
  total: number;
  currentExercise: WorkoutExercise | null;
  nextExercise: WorkoutExercise | null;
  exercisesProgress: { current: number; total: number };
  setsProgress: { completed: number; skipped: number; total: number };
  start: () => void;
  pause: () => void;
  resume: () => void;
  skipSet: () => void;
  skipRest: () => void;
  skipExercise: () => void;
  skipTransition: () => void;
  end: () => void;
  reset: (setup: WorkoutSetup) => void;
}

export function useWorkoutPlayer(setup: WorkoutSetup): WorkoutPlayerApi {
  const [state, dispatch] = useReducer(reducer, setup, initialState);

  useTick(250);

  const remaining =
    state.endTime > 0
      ? Math.max(0, Math.ceil((state.endTime - Date.now()) / 1000))
      : 0;

  const currentEx = state.setup.exercises[state.currentExerciseIndex] ?? null;

  const total =
    state.phase === 'working'
      ? currentEx?.durationSeconds ?? 0
      : state.phase === 'resting'
        ? currentEx?.restSeconds ?? 0
        : state.phase === 'transition'
          ? state.setup.transitionSeconds
          : 0;

  useEffect(() => {
    if (state.endTime <= 0 || remaining > 0) return;
    const now = Date.now();
    if (state.phase === 'working') {
      dispatch({ type: 'SET_COMPLETE', now });
    } else if (state.phase === 'resting') {
      dispatch({ type: 'REST_COMPLETE', now });
    } else if (state.phase === 'transition') {
      dispatch({ type: 'TRANSITION_COMPLETE', now });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, state.phase, state.endTime]);

  const api = useMemo<WorkoutPlayerApi>(() => {
    const setsTotal = state.setup.exercises.reduce(
      (sum, ex) => sum + ex.sets,
      0
    );
    return {
      state,
      remaining,
      total,
      currentExercise: currentEx,
      nextExercise:
        state.setup.exercises[state.currentExerciseIndex + 1] ?? null,
      exercisesProgress: {
        current: Math.min(
          state.currentExerciseIndex + 1,
          state.setup.exercises.length
        ),
        total: state.setup.exercises.length
      },
      setsProgress: {
        completed: state.completedSets.filter((s) => s.completed).length,
        skipped: state.completedSets.filter((s) => s.skipped).length,
        total: setsTotal
      },
      start: () => dispatch({ type: 'START', now: Date.now() }),
      pause: () => dispatch({ type: 'PAUSE', now: Date.now() }),
      resume: () => dispatch({ type: 'RESUME', now: Date.now() }),
      skipSet: () => dispatch({ type: 'SKIP_SET', now: Date.now() }),
      skipRest: () => dispatch({ type: 'SKIP_REST', now: Date.now() }),
      skipExercise: () => dispatch({ type: 'SKIP_EXERCISE', now: Date.now() }),
      skipTransition: () =>
        dispatch({ type: 'SKIP_TRANSITION', now: Date.now() }),
      end: () => dispatch({ type: 'END_SESSION', now: Date.now() }),
      reset: (s) => dispatch({ type: 'RESET', setup: s })
    };
  }, [state, remaining, total, currentEx]);

  return api;
}
