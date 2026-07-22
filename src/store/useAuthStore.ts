import { create } from 'zustand';
import { UserProfile } from '../types';

interface AuthStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isSyncing: boolean;
  lastSyncAt: string | null;
  setUser: (user: UserProfile) => void;
  clearUser: () => void;
  setSyncing: (val: boolean) => void;
  setLastSync: (timestamp: string) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isSyncing: false,
  lastSyncAt: null,
  setUser: (user) => set({ user, isAuthenticated: true }),
  clearUser: () => set({ user: null, isAuthenticated: false }),
  setSyncing: (val) => set({ isSyncing: val }),
  setLastSync: (timestamp) => set({ lastSyncAt: timestamp }),
}));
