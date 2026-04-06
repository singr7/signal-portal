'use client';

import { create } from 'zustand';

export type ActiveFilter = 'all' | 'labs' | 'oss' | 'research';

export interface SectionFeedback {
  liked: boolean;
  disliked: boolean;
  comment: string;
}

export interface QuizState {
  q: number;
  score: number;
  answered: boolean;
}

interface PortalStore {
  // Navigation
  activePage: string;
  setActivePage: (page: string) => void;

  // Digest filter chips
  activeFilter: ActiveFilter;
  setActiveFilter: (filter: ActiveFilter) => void;

  // Per-section feedback (sectionId → state)
  feedbackMap: Record<string, SectionFeedback>;
  setFeedback: (sectionId: string, update: Partial<SectionFeedback>) => void;

  // Quotes slider
  quoteIndex: number;
  setQuoteIndex: (index: number) => void;

  // Adult quiz
  quizState: QuizState;
  setQuizState: (update: Partial<QuizState>) => void;

  // Kids quiz
  kidsQuizState: QuizState;
  setKidsQuizState: (update: Partial<QuizState>) => void;
}

export const usePortalStore = create<PortalStore>((set) => ({
  activePage: 'digest',
  setActivePage: (page) => set({ activePage: page }),

  activeFilter: 'all',
  setActiveFilter: (filter) => set({ activeFilter: filter }),

  feedbackMap: {},
  setFeedback: (sectionId, update) =>
    set((state) => {
      const existing: SectionFeedback = state.feedbackMap[sectionId] ?? {
        liked: false,
        disliked: false,
        comment: '',
      };
      return {
        feedbackMap: {
          ...state.feedbackMap,
          [sectionId]: { ...existing, ...update },
        },
      };
    }),

  quoteIndex: 0,
  setQuoteIndex: (index) => set({ quoteIndex: index }),

  quizState: { q: 0, score: 0, answered: false },
  setQuizState: (update) =>
    set((state) => ({ quizState: { ...state.quizState, ...update } })),

  kidsQuizState: { q: 0, score: 0, answered: false },
  setKidsQuizState: (update) =>
    set((state) => ({ kidsQuizState: { ...state.kidsQuizState, ...update } })),
}));
