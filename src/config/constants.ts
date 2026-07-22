/**
 * SmokeReset — Application Constants
 */

/** Currency symbol used throughout the app (universal neutral symbol) */
export const CURRENCY_SYMBOL = '¤';

/** Step-down algorithm parameters */
export const STEPDOWN = {
  /** Vape: reduce by this percentage every stepInterval days */
  VAPE_REDUCTION_PERCENT: 0.10,
  /** Vape: number of days before each step-down */
  VAPE_STEP_INTERVAL_DAYS: 3,

  /** Cigarettes/IQOS: reduce by this many sticks every stepInterval days */
  CIG_REDUCTION_AMOUNT: 1,
  /** Cigarettes/IQOS: number of days before each step-down */
  CIG_STEP_INTERVAL_DAYS: 4,
} as const;

/** Allowed goal range */
export const GOAL_DAYS_MIN = 14;
export const GOAL_DAYS_MAX = 90;

/** Health milestones: minutes since the quit date when each benefit is achieved */
export const HEALTH_MILESTONES = [
  {
    id: 'heart_rate',
    titleKey: 'health.heartRate.title',
    descriptionKey: 'health.heartRate.desc',
    durationMinutes: 20,
    icon: 'heart-pulse',
  },
  {
    id: 'carbon_monoxide',
    titleKey: 'health.carbonMonoxide.title',
    descriptionKey: 'health.carbonMonoxide.desc',
    durationMinutes: 12 * 60, // 12 hours
    icon: 'lungs',
  },
  {
    id: 'taste_smell',
    titleKey: 'health.tasteSmell.title',
    descriptionKey: 'health.tasteSmell.desc',
    durationMinutes: 48 * 60, // 48 hours
    icon: 'food-apple',
  },
  {
    id: 'lung_function',
    titleKey: 'health.lungFunction.title',
    descriptionKey: 'health.lungFunction.desc',
    durationMinutes: 14 * 24 * 60, // 2 weeks
    icon: 'weather-windy',
  },
  {
    id: 'coughing',
    titleKey: 'health.coughing.title',
    descriptionKey: 'health.coughing.desc',
    durationMinutes: 30 * 24 * 60, // 1 month
    icon: 'shield-check',
  },
] as const;

/** Async storage keys */
export const STORAGE_KEYS = {
  QUIZ_ANSWERS: '@smokereset/quiz_answers',
  PLAN: '@smokereset/plan',
  USAGE_LOGS: '@smokereset/usage_logs',
  SETTINGS: '@smokereset/settings',
  AUTH_USER: '@smokereset/auth_user',
  ONBOARDING_COMPLETE: '@smokereset/onboarding_complete',
} as const;

/** Animation durations (ms) */
export const ANIMATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  SPRING: { damping: 15, stiffness: 150 },
} as const;

/** Circular progress ring dimensions */
export const RING = {
  SIZE: 260,
  STROKE_WIDTH: 18,
  STROKE_BG_OPACITY: 0.15,
} as const;
