import { DailyLimit, QuizAnswers } from '../types';
import { STEPDOWN } from '../config/constants';
import { generateDateRange } from './date';

export const generateVapePlan = (baseline: number, goalDays: number, startDate: string): DailyLimit[] => {
  const limits: DailyLimit[] = [];
  const dates = generateDateRange(startDate, goalDays);
  
  let currentLimit = baseline;
  const reductionAmount = Math.round(baseline * STEPDOWN.VAPE_REDUCTION_PERCENT);
  
  for (let i = 0; i < goalDays; i++) {
    if (i > 0 && i % STEPDOWN.VAPE_STEP_INTERVAL_DAYS === 0) {
      currentLimit = Math.max(0, currentLimit - reductionAmount);
    }
    limits.push({
      day: i + 1,
      maxAllowed: currentLimit,
      date: dates[i]
    });
  }
  
  return limits;
};

export const generateCigarettePlan = (baseline: number, goalDays: number, startDate: string): DailyLimit[] => {
  const limits: DailyLimit[] = [];
  const dates = generateDateRange(startDate, goalDays);
  
  let currentLimit = baseline;
  
  for (let i = 0; i < goalDays; i++) {
    if (i > 0 && i % STEPDOWN.CIG_STEP_INTERVAL_DAYS === 0) {
      currentLimit = Math.max(0, currentLimit - STEPDOWN.CIG_REDUCTION_AMOUNT);
    }
    limits.push({
      day: i + 1,
      maxAllowed: currentLimit,
      date: dates[i]
    });
  }
  
  return limits;
};

export const generatePlan = (quizAnswers: QuizAnswers, startDate: string): DailyLimit[] => {
  const { addictionType, dailyBaseline, goalDays } = quizAnswers;
  
  if (addictionType === 'VAPE') {
    return generateVapePlan(dailyBaseline, goalDays, startDate);
  } else {
    // CIGARETTES or IQOS
    return generateCigarettePlan(dailyBaseline, goalDays, startDate);
  }
};

export const getDailyLimit = (plan: DailyLimit[], dayNumber: number): number => {
  const limit = plan.find(l => l.day === dayNumber);
  return limit ? limit.maxAllowed : 0;
};
