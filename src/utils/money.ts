import { DailyUsageLog, QuizAnswers, SavingsChartDataPoint } from '../types';

export const calculateDailySavings = (
  dailyBaseline: number,
  actualUsed: number,
  productCost: number,
  puffsPerRefill: number | undefined,
  addictionType: string
): number => {
  const savedUnits = Math.max(0, dailyBaseline - actualUsed);
  
  if (addictionType === 'VAPE') {
    const puffs = puffsPerRefill || 1; 
    return savedUnits * (productCost / puffs);
  } else {
    // CIGARETTES or IQOS (assume 20 per pack if productCost is per pack)
    return savedUnits * (productCost / 20);
  }
};

export const calculateCumulativeSavings = (
  usageLogs: DailyUsageLog[],
  quizAnswers: QuizAnswers
): SavingsChartDataPoint[] => {
  let cumulative = 0;
  
  return usageLogs.map(log => {
    const dailySavings = calculateDailySavings(
      quizAnswers.dailyBaseline,
      log.count,
      quizAnswers.productCost,
      quizAnswers.puffsPerRefill,
      quizAnswers.addictionType
    );
    
    cumulative += dailySavings;
    
    return {
      date: log.date,
      cumulativeSaved: cumulative
    };
  });
};
