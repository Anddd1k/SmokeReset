import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { usePlanStore } from '../store/usePlanStore';
import { useDailyStore } from '../store/useDailyStore';
import { Colors } from '../config/colors';
import { getDayNumber } from '../utils/date';
import { calculateDailySavings } from '../utils/money';
import { calculateHealthProgress } from '../utils/health';
import { Header } from '../components/Header';
import { CircularProgress } from '../components/CircularProgress';
import { PlusButton } from '../components/PlusButton';
import { UndoButton } from '../components/UndoButton';
import { QuickStatsBar } from '../components/QuickStatsBar';
import { LimitWarningModal } from '../components/LimitWarningModal';

export default function DashboardScreen() {
  const { t } = useTranslation();
  const { mode } = useThemeStore();
  const colors = Colors[mode];
  const { isSyncing } = useAuthStore();
  const { plan } = usePlanStore();
  const { todayLog, initializeToday, increment, undo, saveLogs, loadLogs } = useDailyStore();

  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (plan && plan.dailyLimits && plan.dailyLimits.length > 0) {
      loadLogs();
      const dayNum = getDayNumber(plan.createdAt);
      const foundLimit = plan.dailyLimits.find(l => l.day === dayNum);
      const limit = foundLimit 
        ? foundLimit.maxAllowed 
        : (plan.dailyLimits[Math.min(Math.max(0, dayNum - 1), plan.dailyLimits.length - 1)]?.maxAllowed || plan.quizAnswers.dailyBaseline || 10);
      initializeToday(limit);
    }
  }, [plan]);

  const handleIncrement = () => {
    increment();
    saveLogs();
    if (todayLog && todayLog.count + 1 > todayLog.maxAllowed) {
      setModalVisible(true);
    }
  };

  const handleUndo = () => {
    undo();
    saveLogs();
  };

  if (!plan || !todayLog) return null;

  const moneySaved = calculateDailySavings(
    plan.quizAnswers.dailyBaseline,
    todayLog.count,
    plan.quizAnswers.productCost,
    plan.quizAnswers.puffsPerRefill,
    plan.quizAnswers.addictionType
  );
  
  const daysOnCourse = getDayNumber(plan.createdAt);
  const healthMilestones = calculateHealthProgress(plan.createdAt);
  const healthProgressRaw = healthMilestones.length 
    ? (healthMilestones.reduce((acc, curr) => acc + curr.progress, 0) / healthMilestones.length) * 100 
    : 0;
  const healthProgress = Math.round(healthProgressRaw);

  const getActionLabel = () => {
    const type = plan.quizAnswers.addictionType;
    if (type === 'VAPE') return t('dashboard.vapeAction', 'Puff');
    if (type === 'CIGARETTES') return t('dashboard.cigAction', 'Cigarette');
    return t('dashboard.iqosAction', 'Stick');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={t('dashboard.title')} showSync isSynced={!isSyncing} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.centerContainer}>
          <CircularProgress 
            current={todayLog.count} 
            max={todayLog.maxAllowed} 
            exceeded={todayLog.exceeded} 
          />
          <View style={{ marginTop: 24 }}>
            <PlusButton onPress={handleIncrement} actionLabel={getActionLabel()} />
          </View>
          <View style={{ marginTop: 12 }}>
            <UndoButton onPress={handleUndo} disabled={todayLog.undoUsed || todayLog.count === 0} />
          </View>
        </View>
      </ScrollView>
      <QuickStatsBar 
        moneySaved={moneySaved} 
        daysOnCourse={daysOnCourse} 
        healthProgress={healthProgress} 
      />
      <LimitWarningModal visible={modalVisible} onDismiss={() => setModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: 'center' },
  centerContainer: { alignItems: 'center', paddingVertical: 40 }
});
