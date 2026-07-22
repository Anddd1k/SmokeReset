import { create } from 'zustand';
import { QuizAnswers } from '../types';

interface QuizStore {
  currentStep: number;
  answers: Partial<QuizAnswers>;
  isComplete: boolean;
  setStep: (step: number) => void;
  updateAnswers: (partial: Partial<QuizAnswers>) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeQuiz: () => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizStore>((set) => ({
  currentStep: -1,
  answers: {},
  isComplete: false,
  setStep: (step) => set({ currentStep: Math.max(-1, Math.min(5, step)) }),
  updateAnswers: (partial) => set((state) => ({ answers: { ...state.answers, ...partial } })),
  nextStep: () => set((state) => ({ currentStep: Math.min(5, state.currentStep + 1) })),
  prevStep: () => set((state) => ({ currentStep: Math.max(-1, state.currentStep - 1) })),
  completeQuiz: () => set({ isComplete: true }),
  resetQuiz: () => set({ currentStep: -1, answers: {}, isComplete: false }),
}));
