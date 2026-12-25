import type { GameProgress } from '../types/escape';

const SAVE_KEY = 'observatory_escape_save_v1';
const BEST_TIME_KEY = 'observatory_escape_best_time_v1';
const SOUND_KEY = 'observatory_escape_sound_v1';

export function loadSavedProgress(): GameProgress | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GameProgress;
    if (typeof parsed?.roomIndex !== 'number' || !Array.isArray(parsed?.inventory)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

export function clearSavedProgress(): void {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadBestTime(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(BEST_TIME_KEY);
    if (!raw) return null;
    const num = Number(raw);
    return Number.isFinite(num) && num > 0 ? num : null;
  } catch {
    return null;
  }
}

export function saveBestTime(seconds: number): number {
  const prev = loadBestTime();
  if (prev === null || seconds < prev) {
    try {
      window.localStorage.setItem(BEST_TIME_KEY, String(seconds));
    } catch {
      // Ignore storage errors
    }
    return seconds;
  }
  return prev;
}

export function loadSoundPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPref(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

export function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
