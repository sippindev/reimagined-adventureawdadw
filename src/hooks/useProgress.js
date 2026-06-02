import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "support-trainer-progress-v1";

const defaultState = {
  completedTickets: {}, // { [ticketId]: { score, at } }
  quizAttempts: [], // [{ at, correct, total }]
  readArticles: {}, // { [articleId]: true }
  streak: { count: 0, lastDay: null },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed };
  } catch {
    return { ...defaultState };
  }
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function isYesterday(dayKey) {
  if (!dayKey) return false;
  const d = new Date(dayKey + "T00:00:00");
  const y = new Date();
  y.setDate(y.getDate() - 1);
  return d.toISOString().slice(0, 10) === y.toISOString().slice(0, 10);
}

// A tiny global store so every component shares the same progress state.
let memoryState = load();
const listeners = new Set();

function setState(updater) {
  memoryState =
    typeof updater === "function" ? updater(memoryState) : updater;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
  } catch {
    /* storage may be unavailable; keep working in memory */
  }
  listeners.forEach((l) => l(memoryState));
}

function bumpStreak(state) {
  const today = todayKey();
  if (state.streak.lastDay === today) return state.streak;
  if (isYesterday(state.streak.lastDay)) {
    return { count: state.streak.count + 1, lastDay: today };
  }
  return { count: 1, lastDay: today };
}

export function useProgress() {
  const [state, setLocal] = useState(memoryState);

  useEffect(() => {
    const listener = (s) => setLocal(s);
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);

  const completeTicket = useCallback((ticketId, score) => {
    setState((s) => ({
      ...s,
      completedTickets: {
        ...s.completedTickets,
        [ticketId]: { score, at: Date.now() },
      },
      streak: bumpStreak(s),
    }));
  }, []);

  const recordQuiz = useCallback((correct, total) => {
    setState((s) => ({
      ...s,
      quizAttempts: [
        ...s.quizAttempts,
        { at: Date.now(), correct, total },
      ].slice(-50),
      streak: bumpStreak(s),
    }));
  }, []);

  const markArticleRead = useCallback((articleId) => {
    setState((s) => ({
      ...s,
      readArticles: { ...s.readArticles, [articleId]: true },
    }));
  }, []);

  const reset = useCallback(() => {
    setState({ ...defaultState });
  }, []);

  return {
    ...state,
    completeTicket,
    recordQuiz,
    markArticleRead,
    reset,
  };
}
