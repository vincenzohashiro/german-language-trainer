import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { dateKey } from './lib/util.js';
import { speak as rawSpeak } from './lib/speech.js';

const SETTINGS_KEY = 'deutsch-trainer.settings.v1';
const PROGRESS_KEY = 'deutsch-trainer.progress.v1';

export const defaultSettings = {
  theme: 'system', // system | light | dark | contrast
  fontScale: 1,
  spacing: false,
  reduceMotion: false,
  speechRate: 0.85,
  voiceURI: '',
  showTranslations: true,
  dailyGoal: 50,
};

const defaultProgress = { xp: 0, lessons: {}, srs: {}, activity: {} };

// Spaced repetition: days until next review for each Leitner box.
export const SRS_INTERVALS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 16 };
const DAY = 24 * 60 * 60 * 1000;

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [settings, setSettings] = useState(() => load(SETTINGS_KEY, defaultSettings));
  const [progress, setProgress] = useState(() => load(PROGRESS_KEY, defaultProgress));

  useEffect(() => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)), [settings]);
  useEffect(() => localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)), [progress]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = settings.theme;
    root.dataset.spacing = settings.spacing ? 'on' : 'off';
    root.dataset.motion = settings.reduceMotion ? 'reduce' : 'auto';
    root.style.setProperty('--font-scale', String(settings.fontScale));
  }, [settings]);

  const updateSettings = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);

  const addXP = useCallback(
    (amount) =>
      setProgress((p) => {
        const k = dateKey();
        return { ...p, xp: p.xp + amount, activity: { ...p.activity, [k]: (p.activity[k] || 0) + amount } };
      }),
    [],
  );

  const recordLesson = useCallback(
    (id, score) =>
      setProgress((p) => {
        const prev = p.lessons[id] || { best: 0, completed: false };
        return {
          ...p,
          lessons: { ...p.lessons, [id]: { best: Math.max(prev.best, score), completed: prev.completed || score >= 0.8 } },
        };
      }),
    [],
  );

  /** grade: 'again' | 'good' | 'easy' */
  const reviewCard = useCallback(
    (id, grade) =>
      setProgress((p) => {
        const prev = p.srs[id] || { box: 0 };
        const box = grade === 'again' ? 1 : Math.min(5, Math.max(1, prev.box) + (grade === 'easy' ? 2 : 1));
        return { ...p, srs: { ...p.srs, [id]: { box, due: Date.now() + SRS_INTERVALS[box] * DAY } } };
      }),
    [],
  );

  const resetProgress = useCallback(() => setProgress(defaultProgress), []);

  const speak = useCallback(
    (text) => rawSpeak(text, { rate: settings.speechRate, voiceURI: settings.voiceURI }),
    [settings.speechRate, settings.voiceURI],
  );

  const value = useMemo(
    () => ({ settings, updateSettings, progress, addXP, recordLesson, reviewCard, resetProgress, speak }),
    [settings, updateSettings, progress, addXP, recordLesson, reviewCard, resetProgress, speak],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);

export function computeStreak(activity) {
  let streak = 0;
  const d = new Date();
  // Today not done yet doesn't break the streak.
  if (!activity[dateKey(d)]) d.setDate(d.getDate() - 1);
  while (activity[dateKey(d)]) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
