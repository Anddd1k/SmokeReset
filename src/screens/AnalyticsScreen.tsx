import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { usePlanStore } from '../store/usePlanStore';
import { useDailyStore } from '../store/useDailyStore';
import { Colors } from '../config/colors';
import { Header } from '../components/Header';
import { UsageChart } from '../components/UsageChart';
import { SavingsChart } from '../components/SavingsChart';
import { HealthMilestoneCard } from '../components/HealthMilestoneCard';
import { calculateCumulativeSavings } from '../utils/money';
import { calculateHealthProgress } from '../utils/health';

type Period = 'Daily' | 'Weekly' | 'Monthly';

export default function AnalyticsScreen() {
  const { t } = useTranslation();
  const { mode } = useThemeStore();
  const colors = Colors[mode];
  const { plan } = usePlanStore();
  const { allLogs } = useDailyStore();
  
  const [period, setPeriod] = useState<Period>('Daily');

  if (!plan) return null;

  const logsArray = Object.values(allLogs);

  const usageData = logsArray.map(log => ({
    date: log.date,
    allowed: log.maxAllowed,
    actual: log.count
  })).slice(-7); // Simplified logic for Daily view

  const savingsData = calculateCumulativeSavings(logsArray, plan.quizAnswers);
  const healthMilestones = calculateHealthProgress(plan.createdAt);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={t('analytics.title')} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.periodSelector}>
          {(['Daily', 'Weekly', 'Monthly'] as Period[]).map((p) => {
            const isSelected = p === period;
            const labelKey = p.toLowerCase() as 'daily' | 'weekly' | 'monthly';
            return (
              <TouchableOpacity
                key={p}
                style={[
                  styles.pill,
                  { borderColor: colors.cardBorder },
                  isSelected && { backgroundColor: Colors.brandGreen, borderColor: Colors.brandGreen }
                ]}
                onPress={() => setPeriod(p)}
              >
                <Text style={[styles.pillText, { color: isSelected ? '#FFF' : colors.textPrimary }]}>
                  {t(`analytics.${labelKey}`)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>{t('analytics.usage')}</Text>
          <UsageChart data={usageData} period={period.toLowerCase() as 'daily' | 'weekly' | 'monthly'} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>{t('analytics.financialSavings')}</Text>
          <SavingsChart data={savingsData} />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>{t('analytics.healthRecovery')}</Text>
          {healthMilestones.map((ms, index) => (
            <HealthMilestoneCard
              key={index}
              titleKey={ms.titleKey}
              descriptionKey={ms.descriptionKey}
              progress={ms.progress}
              icon={ms.icon}
              achieved={ms.progress >= 1}
            />
          ))}
        </View>
        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  periodSelector: { flexDirection: 'row', justifyContent: 'center', marginBottom: 24, gap: 8 },
  pill: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1 },
  pillText: { fontWeight: '600' },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 }
});
