/**
 * SmokeReset — Core Type Definitions
 * All TypeScript interfaces and types for the application.
 */

// ─── Addiction Type ───────────────────────────────────────────────
export type AddictionType = 'VAPE' | 'CIGARETTES' | 'IQOS';

// ─── Usage Range (Vape Only) ──────────────────────────────────────
export type VapeUsageRange = '100-200' | '200-400' | '400-600' | '600+';

export const VAPE_RANGE_MEDIANS: Record<VapeUsageRange, number> = {
  '100-200': 150,
  '200-400': 300,
  '400-600': 500,
  '600+': 700,
};

// ─── Onboarding Quiz Answers ──────────────────────────────────────
export interface QuizAnswers {
  addictionType: AddictionType;
  deviceName?: string;           // Vape only
  puffsPerRefill?: number;       // Vape only
  productCost: number;           // Cost per pack/pod in ¤
  dailyBaseline: number;         // Median puffs or cigarettes/sticks per day
  goalDays: number;              // 14–90 days to quit
}

// ─── Step-Down Plan ───────────────────────────────────────────────
export interface StepDownPlan {
  id: string;
  createdAt: string;             // ISO timestamp
  quizAnswers: QuizAnswers;
  dailyLimits: DailyLimit[];     // Pre-computed array of daily limits
  totalDays: number;
  status: 'active' | 'completed' | 'paused';
}

export interface DailyLimit {
  day: number;                   // 1-indexed day number
  maxAllowed: number;            // Maximum puffs/sticks allowed this day
  date: string;                  // ISO date string (YYYY-MM-DD)
}

// ─── Daily Usage Log ──────────────────────────────────────────────
export interface DailyUsageLog {
  date: string;                  // YYYY-MM-DD
  count: number;                 // Actual usage count
  maxAllowed: number;            // Plan limit for this day
  exceeded: boolean;             // Whether the limit was exceeded
  undoUsed: boolean;             // Whether the single daily undo was consumed
  lastUndoTimestamp?: string;    // When undo was used
  entries: UsageEntry[];         // Individual timestamped entries
}

export interface UsageEntry {
  id: string;
  timestamp: string;             // ISO timestamp
  action: 'increment' | 'undo';
}

// ─── Health Milestone ─────────────────────────────────────────────
export interface HealthMilestone {
  id: string;
  titleKey: string;              // i18n key
  descriptionKey: string;        // i18n key
  durationMinutes: number;       // Duration in minutes since quit
  icon: string;                  // Icon name
  progress: number;              // 0–1 progress toward this milestone
}

// ─── User Profile ─────────────────────────────────────────────────
export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: string;
  lastSyncAt: string;
}

// ─── Firestore Document Shapes ────────────────────────────────────
export interface FirestoreUserDoc {
  profile: UserProfile;
  quizAnswers: QuizAnswers;
  plan: StepDownPlan;
  usageLogs: Record<string, DailyUsageLog>; // keyed by date string
  settings: AppSettings;
}

export interface AppSettings {
  language: 'en' | 'ru' | 'de' | 'fr';
  theme: 'light' | 'dark' | 'system';
}

// ─── Chart Data Types ─────────────────────────────────────────────
export interface UsageChartDataPoint {
  date: string;
  allowed: number;
  actual: number;
}

export interface SavingsChartDataPoint {
  date: string;
  cumulativeSaved: number;
}

export interface CravingEntry {
  timestamp: string;
  hour: number;                  // 0–23 hour of day
}
