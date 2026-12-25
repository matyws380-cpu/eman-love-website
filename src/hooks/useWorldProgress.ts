import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'eman_world_progress_v1';

export interface WorldProgressState {
  discoveredRealms: string[];
  foundGardenRoses: string[];
  foundSecretLadybug: boolean;
  readMoodLetters: string[];
}

const DEFAULT_PROGRESS: WorldProgressState = {
  discoveredRealms: [],
  foundGardenRoses: [],
  foundSecretLadybug: false,
  readMoodLetters: [],
};

function readSavedProgress(): WorldProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<WorldProgressState>;
    return {
      discoveredRealms: Array.isArray(parsed.discoveredRealms) ? parsed.discoveredRealms : [],
      foundGardenRoses: Array.isArray(parsed.foundGardenRoses) ? parsed.foundGardenRoses : [],
      foundSecretLadybug: Boolean(parsed.foundSecretLadybug),
      readMoodLetters: Array.isArray(parsed.readMoodLetters) ? parsed.readMoodLetters : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useWorldProgress() {
  const [progress, setProgress] = useState<WorldProgressState>(readSavedProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const markRealmDiscovered = useCallback((realmId: string) => {
    setProgress((prev) =>
      prev.discoveredRealms.includes(realmId)
        ? prev
        : { ...prev, discoveredRealms: [...prev.discoveredRealms, realmId] }
    );
  }, []);

  const markGardenRoseFound = useCallback((roseId: string) => {
    setProgress((prev) =>
      prev.foundGardenRoses.includes(roseId)
        ? prev
        : { ...prev, foundGardenRoses: [...prev.foundGardenRoses, roseId] }
    );
  }, []);

  const markSecretLadybugFound = useCallback(() => {
    setProgress((prev) =>
      prev.foundSecretLadybug ? prev : { ...prev, foundSecretLadybug: true }
    );
  }, []);

  const markMoodLetterRead = useCallback((letterId: string) => {
    setProgress((prev) =>
      prev.readMoodLetters.includes(letterId)
        ? prev
        : { ...prev, readMoodLetters: [...prev.readMoodLetters, letterId] }
    );
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return {
    progress,
    markRealmDiscovered,
    markGardenRoseFound,
    markSecretLadybugFound,
    markMoodLetterRead,
    resetProgress,
  };
}
