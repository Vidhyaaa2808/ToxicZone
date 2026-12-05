/**
 * Toxic Zone - Progress Saving System
 * Persists unlocked levels and best score in localStorage.
 */

const STORAGE_KEY = 'toxicZoneProgress';

/**
 * Load saved game progress safely.
 * @returns {{ unlockedLevel: number, bestScore: number }}
 */
export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { unlockedLevel: 2, bestScore: 0 };
    }
    const parsed = JSON.parse(raw);
    const unlockedLevel = Number.isInteger(parsed.unlockedLevel)
      ? Math.max(2, Math.min(5, parsed.unlockedLevel))
      : 2;
    const bestScore = Number.isFinite(parsed.bestScore) ? Math.max(0, parsed.bestScore) : 0;
    return { unlockedLevel, bestScore };
  } catch {
    return { unlockedLevel: 2, bestScore: 0 };
  }
}

/**
 * Save game progress safely.
 * @param {{ unlockedLevel: number, bestScore: number }} progress
 */
export function saveProgress({ unlockedLevel, bestScore }) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ unlockedLevel, bestScore })
    );
  } catch {
    // Ignore storage errors (e.g. private browsing restrictions)
  }
}
