import { create } from 'zustand';
import { AppSettings } from '../types';

interface LanguageStore {
  language: AppSettings['language'];
  setLanguage: (lang: AppSettings['language']) => void;
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'en',
  setLanguage: (lang) => {
    set({ language: lang });
    try {
      const i18n = require('../i18n').default;
      if (i18n && i18n.changeLanguage) {
        i18n.changeLanguage(lang);
      }
    } catch (e) {
      console.error('i18n not initialized yet', e);
    }
  },
}));
