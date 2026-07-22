import { create } from 'zustand';
import { DailyUsageLog, UsageEntry } from '../types';
import { saveToStorage, loadFromStorage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';

interface DailyStore {
  todayLog: DailyUsageLog | null;
  allLogs: Record<string, DailyUsageLog>;
  initializeToday: (maxAllowed: number) => void;
  increment: () => void;
  undo: () => boolean;
  loadLogs: () => Promise<void>;
  saveLogs: () => Promise<void>;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const getTodayDate = () => new Date().toISOString().split('T')[0];

export const useDailyStore = create<DailyStore>((set, get) => ({
  todayLog: null,
  allLogs: {},
  
  initializeToday: (maxAllowed: number) => {
    const date = getTodayDate();
    const { allLogs } = get();
    
    let todayLog = allLogs[date];
    if (!todayLog) {
      todayLog = {
        date,
        count: 0,
        maxAllowed,
        exceeded: false,
        undoUsed: false,
        entries: [],
      };
      
      const newAllLogs = { ...allLogs, [date]: todayLog };
      set({ todayLog, allLogs: newAllLogs });
      get().saveLogs();
    } else {
      set({ todayLog });
    }
  },
  
  increment: () => {
    const { todayLog, allLogs } = get();
    if (!todayLog) return;
    
    const date = getTodayDate();
    const newCount = todayLog.count + 1;
    const newEntry: UsageEntry = {
      id: generateId(),
      timestamp: new Date().toISOString(),
      action: 'increment',
    };
    
    const updatedTodayLog: DailyUsageLog = {
      ...todayLog,
      count: newCount,
      exceeded: newCount > todayLog.maxAllowed,
      entries: [...todayLog.entries, newEntry],
    };
    
    const newAllLogs = { ...allLogs, [date]: updatedTodayLog };
    
    set({ todayLog: updatedTodayLog, allLogs: newAllLogs });
    get().saveLogs();
  },
  
  undo: () => {
    const { todayLog, allLogs } = get();
    if (!todayLog) return false;
    
    if (!todayLog.undoUsed && todayLog.count > 0) {
      const date = getTodayDate();
      const newCount = todayLog.count - 1;
      const newEntry: UsageEntry = {
        id: generateId(),
        timestamp: new Date().toISOString(),
        action: 'undo',
      };
      
      const updatedTodayLog: DailyUsageLog = {
        ...todayLog,
        count: newCount,
        exceeded: newCount > todayLog.maxAllowed,
        undoUsed: true,
        lastUndoTimestamp: new Date().toISOString(),
        entries: [...todayLog.entries, newEntry],
      };
      
      const newAllLogs = { ...allLogs, [date]: updatedTodayLog };
      
      set({ todayLog: updatedTodayLog, allLogs: newAllLogs });
      get().saveLogs();
      return true;
    }
    
    return false;
  },
  
  loadLogs: async () => {
    const logs = await loadFromStorage<Record<string, DailyUsageLog>>(STORAGE_KEYS.USAGE_LOGS);
    if (logs) {
      const date = getTodayDate();
      set({ allLogs: logs, todayLog: logs[date] || null });
    }
  },
  
  saveLogs: async () => {
    const { allLogs } = get();
    await saveToStorage(STORAGE_KEYS.USAGE_LOGS, allLogs);
  },
}));
