import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LESSONS } from "@/lib/quran/lessons";
import { isYesterday, todayKey } from "@/lib/utils";

export type ReciteRating = "good" | "retry";
export type Track = "beginner" | "fluency";

export type DayLog = {
  date: string;
  minutes: number;
  lessonIds: string[];
};

export type ReciteLog = {
  date: string;
  surahId: string;
  ayah: number;
  rating: ReciteRating;
};

type ProgressState = {
  hasOnboarded: boolean;
  preferredTrack: Track;
  startedAt: string | null;
  completedLessons: string[];
  completedDrills: string[];
  paceRecords: Record<string, number>;
  streak: number;
  bestStreak: number;
  lastPracticeDate: string | null;
  totalMinutes: number;
  history: DayLog[];
  letterMastery: Record<string, 0 | 1 | 2>;
  reciteLogs: ReciteLog[];
  lastSurahId: string | null;
  onboard: (track?: Track) => void;
  preferTrack: (track: Track) => void;
  completeLesson: (lessonId: string, minutes: number) => void;
  completeDrill: (drillId: string, minutes: number) => void;
  savePace: (surahId: string, seconds: number) => void;
  logMinutes: (minutes: number) => void;
  setLetterMastery: (letterId: string, level: 0 | 1 | 2) => void;
  logRecite: (surahId: string, ayah: number, rating: ReciteRating) => void;
  resetAll: () => void;
};

const empty = {
  hasOnboarded: false,
  preferredTrack: "beginner" as Track,
  startedAt: null as string | null,
  completedLessons: [] as string[],
  completedDrills: [] as string[],
  paceRecords: {} as Record<string, number>,
  streak: 0,
  bestStreak: 0,
  lastPracticeDate: null as string | null,
  totalMinutes: 0,
  history: [] as DayLog[],
  letterMastery: {} as Record<string, 0 | 1 | 2>,
  reciteLogs: [] as ReciteLog[],
  lastSurahId: null as string | null,
};

function touchStreak(state: Pick<ProgressState, "streak" | "bestStreak" | "lastPracticeDate">, date: string) {
  let streak = state.streak;
  if (state.lastPracticeDate === date) {
    // already counted today
  } else if (state.lastPracticeDate && isYesterday(state.lastPracticeDate, date)) {
    streak += 1;
  } else {
    streak = 1;
  }
  return {
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    lastPracticeDate: date,
  };
}

function upsertHistory(history: DayLog[], date: string, minutes: number, lessonId?: string): DayLog[] {
  const i = history.findIndex((h) => h.date === date);
  if (i === -1) {
    return [
      ...history,
      {
        date,
        minutes,
        lessonIds: lessonId ? [lessonId] : [],
      },
    ];
  }
  const row = history[i]!;
  const next = history.slice();
  next[i] = {
    date,
    minutes: row.minutes + minutes,
    lessonIds: lessonId && !row.lessonIds.includes(lessonId) ? [...row.lessonIds, lessonId] : row.lessonIds,
  };
  return next;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...empty,
      onboard: (track = "beginner") =>
        set((s) => ({
          hasOnboarded: true,
          preferredTrack: track,
          startedAt: s.startedAt ?? todayKey(),
        })),
      preferTrack: (track) => set({ preferredTrack: track, hasOnboarded: true }),
      completeLesson: (lessonId, minutes) => {
        const date = todayKey();
        const s = get();
        const already = s.completedLessons.includes(lessonId);
        const streak = touchStreak(s, date);
        set({
          ...streak,
          completedLessons: already ? s.completedLessons : [...s.completedLessons, lessonId],
          totalMinutes: s.totalMinutes + minutes,
          history: upsertHistory(s.history, date, minutes, lessonId),
        });
      },
      completeDrill: (drillId, minutes) => {
        const date = todayKey();
        const s = get();
        const already = s.completedDrills.includes(drillId);
        const streak = touchStreak(s, date);
        set({
          ...streak,
          completedDrills: already ? s.completedDrills : [...s.completedDrills, drillId],
          totalMinutes: s.totalMinutes + minutes,
          history: upsertHistory(s.history, date, minutes, drillId),
        });
      },
      savePace: (surahId, seconds) =>
        set((s) => {
          const prev = s.paceRecords[surahId];
          const best = prev === undefined ? seconds : Math.min(prev, seconds);
          return { paceRecords: { ...s.paceRecords, [surahId]: best } };
        }),
      logMinutes: (minutes) => {
        const date = todayKey();
        const s = get();
        const streak = touchStreak(s, date);
        set({
          ...streak,
          totalMinutes: s.totalMinutes + minutes,
          history: upsertHistory(s.history, date, minutes),
        });
      },
      setLetterMastery: (letterId, level) =>
        set((s) => ({ letterMastery: { ...s.letterMastery, [letterId]: level } })),
      logRecite: (surahId, ayah, rating) => {
        const date = todayKey();
        const s = get();
        const streak = touchStreak(s, date);
        set({
          ...streak,
          lastSurahId: surahId,
          reciteLogs: [...s.reciteLogs, { date, surahId, ayah, rating }].slice(-400),
          history: upsertHistory(s.history, date, 0),
        });
      },
      resetAll: () => set({ ...empty }),
    }),
    {
      name: "iqra-progress-v1",
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<ProgressState>),
        completedDrills:
          (persisted as Partial<ProgressState> | undefined)?.completedDrills ?? current.completedDrills,
        paceRecords: (persisted as Partial<ProgressState> | undefined)?.paceRecords ?? current.paceRecords,
        preferredTrack:
          (persisted as Partial<ProgressState> | undefined)?.preferredTrack ?? current.preferredTrack,
      }),
    },
  ),
);

export function currentLessonId(completed: string[]): string {
  const next = LESSONS.find((l) => !completed.includes(l.id));
  return next?.id ?? LESSONS[LESSONS.length - 1]!.id;
}

export function practicedToday(history: DayLog[], date = todayKey()) {
  return history.some((h) => h.date === date && (h.minutes > 0 || h.lessonIds.length > 0));
}
