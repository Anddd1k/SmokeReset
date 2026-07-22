import { create } from 'zustand';
import { saveToStorage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';
import { AppSettings } from '../types';

interface ThemeStore {
  mode: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (mode: 'light' | 'dark') => void;
}

export const useThemeStore = create<ThemeStore>((set, get) => ({
  mode: 'dark',
  toggleTheme: () => {
    const newMode = get().mode === 'dark' ? 'light' : 'dark';
    set({ mode: newMode });
    saveToStorage(STORAGE_KEYS.SETTINGS, { theme: newMode });
  },
  setTheme: (mode) => {
    set({ mode });
    saveToStorage(STORAGE_KEYS.SETTINGS, { theme: mode });
  },
}));
