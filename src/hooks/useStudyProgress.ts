import { useState, useEffect, useCallback } from 'react';
import { CardSchedule, ChoiceLetter, ConfidenceLevel, QuestionAttempt } from '../types';

export interface StudyProgressState {
  completedBriefSections: Record<string, boolean>; // key: `${moduleId}_${sectionId}`
  microCheckAnswers: Record<string, { selectedIndex: number; correct: boolean }>;
  questionAttempts: Record<string, QuestionAttempt>; // key: question.id
  strikethroughs: Record<string, ChoiceLetter[]>; // key: question.id
  cardSchedules: Record<string, CardSchedule>; // key: flashcard.id or question.id
  blitzBestScore: number;
  blitzCompletedCount: number;
}

const STORAGE_KEY = 'mcat_mastery_studio_v1';

const DEFAULT_STATE: StudyProgressState = {
  completedBriefSections: {},
  microCheckAnswers: {},
  questionAttempts: {},
  strikethroughs: {},
  cardSchedules: {},
  blitzBestScore: 0,
  blitzCompletedCount: 0,
};

function loadState(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState<StudyProgressState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [state]);

  const markBriefSectionDone = useCallback((moduleId: number, sectionId: string) => {
    const key = `${moduleId}_${sectionId}`;
    setState((prev) => ({
      ...prev,
      completedBriefSections: { ...prev.completedBriefSections, [key]: true },
    }));
  }, []);

  const answerMicroCheck = useCallback((moduleId: number, sectionId: string, selectedIndex: number, correct: boolean) => {
    const key = `${moduleId}_${sectionId}`;
    setState((prev) => ({
      ...prev,
      completedBriefSections: { ...prev.completedBriefSections, [key]: true },
      microCheckAnswers: {
        ...prev.microCheckAnswers,
        [key]: { selectedIndex, correct },
      },
    }));
  }, []);

  const recordQuestionAttempt = useCallback(
    (questionId: string, selected: ChoiceLetter, correct: boolean, confidence: ConfidenceLevel, usedNudge: boolean) => {
      setState((prev) => ({
        ...prev,
        questionAttempts: {
          ...prev.questionAttempts,
          [questionId]: {
            selected,
            correct,
            confidence,
            usedNudge,
            timestamp: Date.now(),
          },
        },
      }));
    },
    []
  );

  const clearQuestionAttempt = useCallback((questionId: string) => {
    setState((prev) => {
      const next = { ...prev.questionAttempts };
      delete next[questionId];
      return { ...prev, questionAttempts: next };
    });
  }, []);

  const toggleStrikethrough = useCallback((questionId: string, letter: ChoiceLetter) => {
    setState((prev) => {
      const current = prev.strikethroughs[questionId] || [];
      const exists = current.includes(letter);
      const updated = exists ? current.filter((l) => l !== letter) : [...current, letter];
      return {
        ...prev,
        strikethroughs: { ...prev.strikethroughs, [questionId]: updated },
      };
    });
  }, []);

  const rateFlashcard = useCallback((cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => {
    setState((prev) => {
      const existing = prev.cardSchedules[cardId] || {
        intervalDays: 0,
        ease: 2.5,
        dueAt: 0,
        reps: 0,
        lapses: 0,
      };
      let nextInterval = 1;
      let nextEase = existing.ease;
      let nextReps = existing.reps;
      let nextLapses = existing.lapses;

      if (rating === 'again') {
        nextInterval = 0.007; // ~10 minutes
        nextEase = Math.max(1.3, existing.ease - 0.2);
        nextReps = 0;
        nextLapses += 1;
      } else if (rating === 'hard') {
        nextInterval = existing.reps === 0 ? 0.5 : Math.max(1, existing.intervalDays * 1.2);
        nextEase = Math.max(1.3, existing.ease - 0.15);
        nextReps += 1;
      } else if (rating === 'good') {
        nextInterval = existing.reps === 0 ? 1 : existing.reps === 1 ? 3 : existing.intervalDays * existing.ease;
        nextReps += 1;
      } else {
        nextInterval = existing.reps === 0 ? 4 : existing.intervalDays * existing.ease * 1.3;
        nextEase = existing.ease + 0.15;
        nextReps += 1;
      }

      const dueAt = Date.now() + nextInterval * 24 * 60 * 60 * 1000;
      return {
        ...prev,
        cardSchedules: {
          ...prev.cardSchedules,
          [cardId]: {
            intervalDays: nextInterval,
            ease: nextEase,
            dueAt,
            reps: nextReps,
            lapses: nextLapses,
          },
        },
      };
    });
  }, []);

  const recordBlitzScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      blitzBestScore: Math.max(prev.blitzBestScore, score),
      blitzCompletedCount: prev.blitzCompletedCount + 1,
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const importProgress = useCallback((rawInput: string): { ok: boolean; message: string } => {
    try {
      let jsonStr = rawInput.trim();
      if (!jsonStr) {
        return { ok: false, message: 'Paste a sync code or select a backup file first.' };
      }
      // Support either raw JSON or compact MCAT-SYNC:<base64> code
      if (jsonStr.startsWith('MCAT-SYNC:')) {
        const b64 = jsonStr.slice('MCAT-SYNC:'.length).trim();
        jsonStr = decodeURIComponent(escape(atob(b64)));
      }
      const parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, message: 'Invalid backup format.' };
      }
      const data = parsed.state && typeof parsed.state === 'object' ? parsed.state : parsed;
      const merged: StudyProgressState = {
        completedBriefSections:
          data.completedBriefSections && typeof data.completedBriefSections === 'object'
            ? data.completedBriefSections
            : {},
        microCheckAnswers:
          data.microCheckAnswers && typeof data.microCheckAnswers === 'object' ? data.microCheckAnswers : {},
        questionAttempts:
          data.questionAttempts && typeof data.questionAttempts === 'object' ? data.questionAttempts : {},
        strikethroughs:
          data.strikethroughs && typeof data.strikethroughs === 'object' ? data.strikethroughs : {},
        cardSchedules:
          data.cardSchedules && typeof data.cardSchedules === 'object' ? data.cardSchedules : {},
        blitzBestScore: typeof data.blitzBestScore === 'number' ? data.blitzBestScore : 0,
        blitzCompletedCount: typeof data.blitzCompletedCount === 'number' ? data.blitzCompletedCount : 0,
      };
      setState(merged);
      const qCount = Object.keys(merged.questionAttempts).length;
      const mcCount = Object.keys(merged.microCheckAnswers).length;
      return {
        ok: true,
        message: `Progress restored (${mcCount} micro-checks, ${qCount} passage questions, ${Object.keys(merged.cardSchedules).length} flashcards).`,
      };
    } catch {
      return { ok: false, message: 'Could not read that backup file or sync code. Please double-check and try again.' };
    }
  }, []);

  return {
    state,
    markBriefSectionDone,
    answerMicroCheck,
    recordQuestionAttempt,
    clearQuestionAttempt,
    toggleStrikethrough,
    rateFlashcard,
    recordBlitzScore,
    resetProgress,
    importProgress,
  };
}
