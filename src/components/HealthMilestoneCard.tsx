import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';

interface HealthMilestoneCardProps {
  titleKey: string;
  descriptionKey: string;
  progress: number;
  icon: string;
  achieved: boolean;
}

export const HealthMilestoneCard: React.FC<HealthMilestoneCardProps> = ({
  titleKey,
  descriptionKey,
  progress,
  icon,
  achieved,
}) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  const displayProgress = Math.round(progress * 100);

  return (
    <View style={[
      styles.card, 
      { backgroundColor: themeColors.card },
      achieved && { borderColor: Colors.brandGreen, borderWidth: 1 }
    ]}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons 
            name={icon as any} 
            size={24} 
            color={achieved ? Colors.brandGreen : textColor} 
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: textColor }]}>
            {t(titleKey)}
          </Text>
          <Text style={[styles.description, { color: themeColors.textSecondary }]}>
            {t(descriptionKey)}
          </Text>
        </View>
        {achieved && (
          <MaterialCommunityIcons 
            name="check-circle" 
            size={24} 
            color={Colors.brandGreen} 
            style={styles.checkIcon} 
          />
        )}
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarWrapper}>
          <View style={[styles.progressBarBackground, { backgroundColor: themeColors.surface || themeColors.bg || '#E0E0E0' }]} />
          <View style={[
            styles.progressBarFill, 
            { width: `${displayProgress}%`, backgroundColor: Colors.brandGreen }
          ]} />
        </View>
        <Text style={[styles.progressText, { color: textColor }]}>
          {displayProgress}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
  },
  checkIcon: {
    marginLeft: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarWrapper: {
    flex: 1,
    height: 6,
    marginRight: 12,
    justifyContent: 'center',
  },
  progressBarBackground: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 3,
  },
  progressBarFill: {
    height: 6,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
    width: 40,
    textAlign: 'right',
  },
});
