import { useCallback, useEffect, useRef, useState } from 'react';

interface UseTimerOptions {
  /** 'up' = stopwatch, 'down' = countdown from durationSec */
  mode: 'up' | 'down';
  durationSec?: number;
  autoStart?: boolean;
  onFinish?: () => void;
}

/**
 * Wall-clock based timer: elapsed time is computed from Date.now(),
 * so it stays accurate even if the JS thread is paused (app in background).
 */
export function useTimer({ mode, durationSec = 0, autoStart = false, onFinish }: UseTimerOptions) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(autoStart);
  const startedAtRef = useRef<number | null>(autoStart ? Date.now() : null);
  const accumulatedRef = useRef(0);
  const finishedRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const currentElapsed = useCallback(
    () => accumulatedRef.current + (startedAtRef.current ? Date.now() - startedAtRef.current : 0),
    [],
  );

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const ms = currentElapsed();
      setElapsedMs(ms);
      if (mode === 'down' && !finishedRef.current && ms >= durationSec * 1000) {
        finishedRef.current = true;
        accumulatedRef.current = durationSec * 1000;
        startedAtRef.current = null;
        setElapsedMs(durationSec * 1000);
        setRunning(false);
        onFinishRef.current?.();
      }
    }, 250);
    return () => clearInterval(id);
  }, [running, mode, durationSec, currentElapsed]);

  const start = useCallback(() => {
    if (startedAtRef.current !== null || finishedRef.current) return;
    startedAtRef.current = Date.now();
    setRunning(true);
  }, []);

  const pause = useCallback(() => {
    if (startedAtRef.current === null) return;
    accumulatedRef.current = currentElapsed();
    startedAtRef.current = null;
    setElapsedMs(accumulatedRef.current);
    setRunning(false);
  }, [currentElapsed]);

  const reset = useCallback(
    (startAfterReset = false) => {
      accumulatedRef.current = 0;
      finishedRef.current = false;
      startedAtRef.current = startAfterReset ? Date.now() : null;
      setElapsedMs(0);
      setRunning(startAfterReset);
    },
    [],
  );

  const elapsedSec = Math.floor(elapsedMs / 1000);
  const remainingSec = Math.max(0, durationSec - elapsedSec);
  const progress = durationSec > 0 ? Math.min(1, elapsedMs / (durationSec * 1000)) : 0;

  return {
    elapsedSec,
    remainingSec,
    /** 0..1, only meaningful for countdown */
    progress,
    running,
    finished: mode === 'down' && elapsedMs >= durationSec * 1000 && durationSec > 0,
    start,
    pause,
    reset,
    getElapsedSec: () => Math.floor(currentElapsed() / 1000),
  };
}
