import { GlossaryTerm, StudyStats } from '../types';

const KEYS = {
  BOOKMARKS: 'heritex.bookmarks.v1',
  NOTES: 'heritex.notes.v1',
  RECENT: 'heritex.recent.v1',
  CUSTOM_TERMS: 'heritex.customTerms.v1',
  STUDY_STATS: 'heritex.studyStats.v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function loadBookmarks(): string[] {
  return readJson<string[]>(KEYS.BOOKMARKS, ['muqarnas', 'kintsugi', 'griot']);
}

export function saveBookmarks(ids: string[]): void {
  writeJson(KEYS.BOOKMARKS, ids);
}

export function loadNotes(): Record<string, string> {
  return readJson<Record<string, string>>(KEYS.NOTES, {});
}

export function saveNotes(notes: Record<string, string>): void {
  writeJson(KEYS.NOTES, notes);
}

export function loadRecentIds(): string[] {
  return readJson<string[]>(KEYS.RECENT, ['muqarnas', 'kintsugi', 'kathakali']);
}

export function saveRecentIds(ids: string[]): void {
  writeJson(KEYS.RECENT, ids.slice(0, 8));
}

export function loadCustomTerms(): GlossaryTerm[] {
  return readJson<GlossaryTerm[]>(KEYS.CUSTOM_TERMS, []);
}

export function saveCustomTerms(terms: GlossaryTerm[]): void {
  writeJson(KEYS.CUSTOM_TERMS, terms);
}

export function loadStudyStats(): StudyStats {
  return readJson<StudyStats>(KEYS.STUDY_STATS, {
    reviewedIds: [],
    quizCorrect: 0,
    quizAttempts: 0,
    streakDays: 1,
  });
}

export function saveStudyStats(stats: StudyStats): void {
  writeJson(KEYS.STUDY_STATS, stats);
}
