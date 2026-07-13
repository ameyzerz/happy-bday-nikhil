/**
 * Central journey/unlock state. Tiny pub-sub so any module can react to
 * changes (nav dots, progress bar, toasts, section reveals) without
 * reaching into each other's DOM.
 */
import { CONTENT } from "../content.js";

const STORAGE_KEY = "bday-journey-v1";

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.unlockedIds)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function persist(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        unlockedIds: [...state.unlockedIds],
        started: state.started,
        musicStarted: state.musicStarted,
        levelIndex: state.levelIndex,
      })
    );
  } catch {
    /* localStorage unavailable (private mode etc) — journey just won't persist */
  }
}

const persisted = loadPersisted();

const state = {
  sections: CONTENT.sections,
  unlockedIds: new Set(
    persisted?.unlockedIds ?? CONTENT.sections.filter((s) => !s.locked).map((s) => s.id)
  ),
  started: persisted?.started ?? false,
  musicStarted: persisted?.musicStarted ?? false,
  levelIndex: persisted?.levelIndex ?? 0, // how many trivia questions answered correctly
};

const listeners = new Set();

function emit() {
  persist(state);
  listeners.forEach((fn) => fn(state));
}

export const Journey = {
  subscribe(fn) {
    listeners.add(fn);
    fn(state); // fire immediately with current state
    return () => listeners.delete(fn);
  },

  isUnlocked(id) {
    return state.unlockedIds.has(id);
  },

  get sections() {
    return state.sections;
  },

  get started() {
    return state.started;
  },

  get musicStarted() {
    return state.musicStarted;
  },

  get levelIndex() {
    return state.levelIndex;
  },

  get totalSections() {
    return state.sections.length;
  },

  get unlockedCount() {
    return state.unlockedIds.size;
  },

  get progressPercent() {
    return Math.round((state.unlockedIds.size / state.sections.length) * 100);
  },

  start() {
    if (state.started) return;
    state.started = true;
    state.musicStarted = true;
    emit();
  },

  /** Unlock a section by id (idempotent). Returns true if it was newly unlocked. */
  unlock(id) {
    if (!id || state.unlockedIds.has(id)) return false;
    state.unlockedIds.add(id);
    emit();
    return true;
  },

  advanceLevel() {
    state.levelIndex += 1;
    emit();
  },

  reset() {
    state.unlockedIds = new Set(CONTENT.sections.filter((s) => !s.locked).map((s) => s.id));
    state.started = false;
    state.musicStarted = false;
    state.levelIndex = 0;
    emit();
  },
};
