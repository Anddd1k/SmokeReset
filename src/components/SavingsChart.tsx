import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';
import { CURRENCY_SYMBOL } from '../config/constants';

interface SavingsDataPoint {
  date: string;
  cumulativeSaved: number;
}

interface SavingsChartProps {
  data: SavingsDataPoint[];
}

export const SavingsChart: React.FC<SavingsChartProps> = ({ data }) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  const screenWidth = Dimensions.get('window').width;
  
  if (!data || data.length === 0) {
    return (
      <View style={[styles.card, { backgroundColor: themeColors.card }]}>
        <Text style={[styles.title, { color: textColor }]}>{t('analytics.savings', 'Savings')}</Text>
        <View style={styles.placeholder}>
          <Text style={{ color: themeColors.textSecondary }}>No data yet</Text>
        </View>
      </View>
    );
  }

  const chartData = {
    labels: data.map(d => d.date.substring(0, 5)),
    datasets: [
      {
        data: data.map(d => d.cumulativeSaved),
        color: () => Colors.brandGreen,
      },
    ],
  };

  return (
    <View style={[styles.card, { backgroundColor: themeColors.card }]}>
      <Text style={[styles.title, { color: textColor }]}>{t('analytics.savings', 'Savings')}</Text>
      
      <LineChart
        data={chartData}
        width={screenWidth - 64}
        height={220}
        yAxisLabel={CURRENCY_SYMBOL || '¤'}
        chartConfig={{
          backgroundColor: themeColors.card,
          backgroundGradientFrom: themeColors.card,
          backgroundGradientTo: themeColors.card,
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(130, 177, 147, ${opacity})`,
          labelColor: (opacity = 1) => themeColors.textSecondary,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: Colors.brandGreen,
          },
        }}
        bezier
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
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
  placeholder: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
