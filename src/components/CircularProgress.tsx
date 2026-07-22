import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';
import { RING } from '../config/constants';

interface CircularProgressProps {
  current: number;
  max: number;
  exceeded: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({ current, max, exceeded }) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  
  const size = RING.SIZE || 260;
  const strokeWidth = RING.STROKE_WIDTH || 18;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  const progress = Math.min(current / max, 1);
  const strokeDashoffset = circumference * (1 - progress);
  
  const themeColors = Colors[mode];
  const strokeColor = exceeded ? (Colors.accent?.red || '#E74C3C') : Colors.brandGreen;
  const remaining = Math.max(0, max - current);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} style={styles.svg}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.brandGreen}
          strokeWidth={strokeWidth}
          strokeOpacity={RING.STROKE_BG_OPACITY || 0.15}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </Svg>
      <View style={styles.contentContainer}>
        <Text style={[styles.mainText, { color: themeColors.textPrimary || themeColors.text }]}>
          {current} / {max}
        </Text>
        <Text style={[styles.subText, { color: themeColors.textSecondary }]}>
          {remaining} {t('dashboard.remaining', 'remaining')}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    transform: [{ rotate: '-90deg' }],
  },
  contentContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainText: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  subText: {
    fontSize: 14,
    marginTop: 4,
  },
});
