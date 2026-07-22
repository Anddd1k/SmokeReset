import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Rect, Text as SvgText, Line } from 'react-native-svg';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';

interface UsageDataPoint {
  date: string;
  allowed: number;
  actual: number;
}

interface UsageChartProps {
  data: UsageDataPoint[];
  period: 'daily' | 'weekly' | 'monthly';
}

export const UsageChart: React.FC<UsageChartProps> = ({ data, period }) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  const screenWidth = Dimensions.get('window').width;
  const chartWidth = screenWidth - 64;
  const chartHeight = 200;
  
  if (!data || data.length === 0) {
    return (
      <View style={[styles.card, { backgroundColor: themeColors.card }]}>
        <Text style={[styles.title, { color: textColor }]}>{t('analytics.usage', 'Usage')}</Text>
        <View style={styles.placeholder}>
          <Text style={{ color: themeColors.textSecondary }}>No data yet</Text>
        </View>
      </View>
    );
  }

  const maxValue = Math.max(
    ...data.map(d => Math.max(d.allowed, d.actual)),
    1 // prevent division by zero
  );

  const paddingTop = 20;
  const paddingBottom = 30;
  const paddingHorizontal = 10;
  const drawingHeight = chartHeight - paddingTop - paddingBottom;
  
  const barWidth = 10;
  const groupSpacing = (chartWidth - paddingHorizontal * 2) / data.length;

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <Text style={[styles.title, { color: textColor }]}>{t('analytics.usage', 'Usage')}</Text>
      
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.brandBlue }]} />
          <Text style={[styles.legendText, { color: themeColors.textSecondary }]}>Allowed</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.brandGreen }]} />
          <Text style={[styles.legendText, { color: themeColors.textSecondary }]}>Actual</Text>
        </View>
      </View>

      <Svg width={chartWidth} height={chartHeight}>
        {/* Grid lines */}
        {[0, 0.5, 1].map((ratio, index) => {
          const y = paddingTop + drawingHeight * (1 - ratio);
          return (
            <Line
              key={`grid-${index}`}
              x1={paddingHorizontal}
              y1={y}
              x2={chartWidth - paddingHorizontal}
              y2={y}
              stroke={themeColors.textSecondary}
              strokeOpacity={0.2}
              strokeWidth={1}
            />
          );
        })}

        {/* Bars */}
        {data.map((point, index) => {
          const x = paddingHorizontal + index * groupSpacing + groupSpacing / 2;
          
          const allowedHeight = (point.allowed / maxValue) * drawingHeight;
          const actualHeight = (point.actual / maxValue) * drawingHeight;
          
          const actualColor = point.actual > point.allowed 
            ? (Colors.accent?.red || '#E74C3C') 
            : Colors.brandGreen;

          return (
            <React.Fragment key={`group-${index}`}>
              <Rect
                x={x - barWidth - 2}
                y={paddingTop + drawingHeight - allowedHeight}
                width={barWidth}
                height={allowedHeight}
                fill={Colors.brandBlue}
                rx={2}
              />
              <Rect
                x={x + 2}
                y={paddingTop + drawingHeight - actualHeight}
                width={barWidth}
                height={actualHeight}
                fill={actualColor}
                rx={2}
              />
              <SvgText
                x={x}
                y={chartHeight - 10}
                fill={themeColors.textSecondary}
                fontSize={10}
                textAnchor="middle"
              >
                {point.date.substring(0, 5)}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  legend: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
  },
  placeholder: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
