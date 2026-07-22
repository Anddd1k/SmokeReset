import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';
import { CURRENCY_SYMBOL } from '../config/constants';

interface QuickStatsBarProps {
  moneySaved: number;
  daysOnCourse: number;
  healthProgress: number;
}

export const QuickStatsBar: React.FC<QuickStatsBarProps> = ({
  moneySaved,
  daysOnCourse,
  healthProgress,
}) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card, shadowColor: textColor }]}>
      <View style={styles.item}>
        <Ionicons name="wallet-outline" size={24} color={Colors.brandGreen} />
        <Text style={[styles.value, { color: textColor }]}>
          {moneySaved.toFixed(2)} {CURRENCY_SYMBOL || '¤'}
        </Text>
        <Text style={[styles.label, { color: themeColors.textSecondary }]}>
          {t('dashboard.moneySaved', 'Money Saved')}
        </Text>
      </View>
      
      <View style={[styles.divider, { backgroundColor: themeColors.textSecondary }]} />
      
      <View style={styles.item}>
        <Ionicons name="calendar-outline" size={24} color={Colors.brandBlue} />
        <Text style={[styles.value, { color: textColor }]}>{daysOnCourse}</Text>
        <Text style={[styles.label, { color: themeColors.textSecondary }]}>
          {t('dashboard.daysOnCourse', 'Days on Course')}
        </Text>
      </View>

      <View style={[styles.divider, { backgroundColor: themeColors.textSecondary }]} />

      <View style={styles.item}>
        <Ionicons name="fitness-outline" size={24} color={Colors.accent?.red || '#E74C3C'} />
        <Text style={[styles.value, { color: textColor }]}>{Math.round(healthProgress)}%</Text>
        <Text style={[styles.label, { color: themeColors.textSecondary }]}>
          {t('dashboard.healthProgress', 'Health')}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 8,
    elevation: 3,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '60%',
    opacity: 0.2,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 2,
  },
  label: {
    fontSize: 11,
  },
});
