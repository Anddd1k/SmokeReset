import { create } from 'zustand';
import { StepDownPlan } from '../types';
import { saveToStorage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';

interface PlanStore {
  plan: StepDownPlan | null;
  setPlan: (plan: StepDownPlan) => void;
  clearPlan: () => void;
}

export const usePlanStore = create<PlanStore>((set) => ({
  plan: null,
  setPlan: (plan) => {
    set({ plan });
    saveToStorage(STORAGE_KEYS.PLAN, plan);
  },
  clearPlan: () => {
    set({ plan: null });
    saveToStorage(STORAGE_KEYS.PLAN, null);
  },
}));
