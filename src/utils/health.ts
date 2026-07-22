import { HealthMilestone } from '../types';
import { HEALTH_MILESTONES } from '../config/constants';

export const calculateHealthProgress = (planStartDate: string): HealthMilestone[] => {
  const start = new Date(planStartDate).getTime();
  const now = new Date().getTime();
  
  const elapsedMinutes = Math.max(0, Math.floor((now - start) / (1000 * 60)));
  
  return HEALTH_MILESTONES.map(milestone => {
    let progress = elapsedMinutes / milestone.durationMinutes;
    if (progress > 1) progress = 1;
    if (progress < 0) progress = 0;
    
    return {
      ...milestone,
      progress
    };
  });
};
