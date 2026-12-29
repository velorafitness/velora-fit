import { useEffect, useMemo, useReducer } from 'react';
import { useTick } from './useTick';
import type { SessionSet, SessionSetup } from '../types';

// ─── State ───────────────────────────────────────────────────────

export type PlayerPhase =
  | 'idle'       // before start
  | 'working'    // timer for current set running
  | 'resting'    // rest timer running
  | 'paused'     // paused during working or resting
  | 'summary';   // session finished (user decides to save or discard)

export interface PlayerState {
  phase: PlayerPhase;
  setup: SessionSetup;
  currentSetIndex: number;
  completedSets: SessionSet[];
  startedAt: number; // ms timestamp
  endTime: number; // ms timestamp (0 if not running)
  pausedFromPhase: 'working' | 'resting' | null;
  remainingAtPause: number; // seconds
  endedAt: number; // ms timestamp
}

function initialState(setup: SessionSetup): PlayerState {
  return {
    phase: 'idle',
    setup,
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
  | { type: 'PAUSE'; now: number }
  | { type: 'RESUME'; now: number }
  | { type: 'SKIP_SET'; now: number }
  | { type: 'SKIP_REST'; now: number }
  | { type: 'END_SESSION'; now: number }
  | { type: 'RESET'; setup: SessionSetup };

// ─── Reducer ─────────────────────────────────────────────────────

function makeSet(
  setNumber: number,
  durationSeconds: number,
  completed: boolean,
  skipped: boolean
): SessionSet {
  return { setNumber, durationSeconds, completed, skipped };
}

function reducer(state: PlayerState, action: Action): PlayerState {
  switch (action.type) {
    case 'START': {
      return {
        ...state,
        phase: 'working',
        currentSetIndex: 0,
        completedSets: [],
        startedAt: action.now,
        endTime: action.now + state.setup.durationSeconds * 1000,
        pausedFromPhase: null,
        remainingAtPause: 0,
        endedAt: 0
      };
    }

    case 'SET_COMPLETE': {
      if (state.phase !== 'working') return state;

      const newSet = makeSet(
        state.currentSetIndex + 1,
        state.setup.durationSeconds,
        true,
        false
      );
      const newCompletedSets = [...state.completedSets, newSet];

      const isLastSet = state.currentSetIndex >= state.setup.sets - 1;

      if (isLastSet) {
        return {
          ...state,
          phase: 'summary',
          completedSets: newCompletedSets,
          endTime: 0,
          endedAt: action.now
        };
      }

      // → resting
      return {
        ...state,
        phase: 'resting',
        completedSets: newCompletedSets,
        endTime: action.now + state.setup.restSeconds * 1000
      };
    }

    case 'REST_COMPLETE': {
      if (state.phase !== 'resting') return state;

      return {
        ...state,
        phase: 'working',
        currentSetIndex: state.currentSetIndex + 1,
        endTime: action.now + state.setup.durationSeconds * 1000
      };
    }

    case 'PAUSE': {
      if (state.phase !== 'working' && state.phase !== 'resting') return state;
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
      const newEndTime = action.now + state.remainingAtPause * 1000;

      if (state.pausedFromPhase === 'resting') {
        return {
          ...state,
          phase: 'resting',
          endTime: newEndTime,
          pausedFromPhase: null,
          remainingAtPause: 0
        };
      }
      return {
        ...state,
        phase: 'working',
        endTime: newEndTime,
        pausedFromPhase: null,
        remainingAtPause: 0
      };
    }

    case 'SKIP_SET': {
      // Skip set is allowed from working OR paused-from-working
      const isWorking = state.phase === 'working';
      const isPausedWorking =
        state.phase === 'paused' && state.pausedFromPhase === 'working';
      if (!isWorking && !isPausedWorking) return state;

      const newSet = makeSet(
        state.currentSetIndex + 1,
        state.setup.durationSeconds,
        false,
        true
      );
      const newCompletedSets = [...state.completedSets, newSet];

      const isLastSet = state.currentSetIndex >= state.setup.sets - 1;

      if (isLastSet) {
        return {
          ...state,
          phase: 'summary',
          completedSets: newCompletedSets,
          endTime: 0,
          pausedFromPhase: null,
          remainingAtPause: 0,
          endedAt: action.now
        };
      }

      return {
        ...state,
        phase: 'resting',
        completedSets: newCompletedSets,
        endTime: action.now + state.setup.restSeconds * 1000,
        pausedFromPhase: null,
        remainingAtPause: 0
      };
    }

    case 'SKIP_REST': {
      const isResting = state.phase === 'resting';
      const isPausedResting =
        state.phase === 'paused' && state.pausedFromPhase === 'resting';
      if (!isResting && !isPausedResting) return state;

      return {
        ...state,
        phase: 'working',
        currentSetIndex: state.currentSetIndex + 1,
        endTime: action.now + state.setup.durationSeconds * 1000,
        pausedFromPhase: null,
        remainingAtPause: 0
      };
    }

    case 'END_SESSION': {
      // Can end from any active or paused phase
      if (
        state.phase === 'summary' ||
        state.phase === 'idle'
      ) {
        return state;
      }

      // Mark current set as skipped if we were in working
      const newCompletedSets = [...state.completedSets];
      const wasWorking =
        state.phase === 'working' ||
        (state.phase === 'paused' && state.pausedFromPhase === 'working');

      if (wasWorking) {
        newCompletedSets.push(
          makeSet(
            state.currentSetIndex + 1,
            state.setup.durationSeconds,
            false,
            true
          )
        );
      }

      return {
        ...state,
        phase: 'summary',
        completedSets: newCompletedSets,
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

export interface SessionPlayerApi {
  state: PlayerState;
  remaining: number;
  total: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  skipSet: () => void;
  skipRest: () => void;
  end: () => void;
  reset: (setup: SessionSetup) => void;
}

export function useSessionPlayer(setup: SessionSetup): SessionPlayerApi {
  const [state, dispatch] = useReducer(reducer, setup, initialState);

  useTick(250);

  const remaining =
    state.endTime > 0
      ? Math.max(0, Math.ceil((state.endTime - Date.now()) / 1000))
      : 0;

  const total =
    state.phase === 'working'
      ? state.setup.durationSeconds
      : state.phase === 'resting'
        ? state.setup.restSeconds
        : 0;

  // Auto-transitions based on remaining time
  useEffect(() => {
    if (state.endTime <= 0 || remaining > 0) return;

    const now = Date.now();
    if (state.phase === 'working') {
      dispatch({ type: 'SET_COMPLETE', now });
    } else if (state.phase === 'resting') {
      dispatch({ type: 'REST_COMPLETE', now });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, state.phase, state.endTime]);

  const api = useMemo<SessionPlayerApi>(
    () => ({
      state,
      remaining,
      total,
      start: () => dispatch({ type: 'START', now: Date.now() }),
      pause: () => dispatch({ type: 'PAUSE', now: Date.now() }),
      resume: () => dispatch({ type: 'RESUME', now: Date.now() }),
      skipSet: () => dispatch({ type: 'SKIP_SET', now: Date.now() }),
      skipRest: () => dispatch({ type: 'SKIP_REST', now: Date.now() }),
      end: () => dispatch({ type: 'END_SESSION', now: Date.now() }),
      reset: (setup) => dispatch({ type: 'RESET', setup })
    }),
    [state, remaining, total]
  );

  return api;
}
