import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import './src/i18n';
import AppNavigator from './src/navigation/AppNavigator';
import { useThemeStore } from './src/store/useThemeStore';
import { usePlanStore } from './src/store/usePlanStore';
import { useLanguageStore } from './src/store/useLanguageStore';
import { Colors } from './src/config/colors';
import { STORAGE_KEYS } from './src/config/constants';
import type { StepDownPlan } from './src/types';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const { mode, setTheme } = useThemeStore();
  const { setPlan } = usePlanStore();
  const { setLanguage } = useLanguageStore();

  useEffect(() => {
    async function loadInitialData() {
      try {
        const storedPlan = await AsyncStorage.getItem(STORAGE_KEYS.PLAN);
        if (storedPlan) {
          setPlan(JSON.parse(storedPlan) as StepDownPlan);
        }
        
        // Also load settings if needed here...
        // For example, if storedTheme or storedLanguage is available
      } catch (e) {
        console.error('Failed to load initial data', e);
      } finally {
        setIsReady(true);
      }
    }
    loadInitialData();
  }, [setPlan]);

  if (!isReady) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: Colors[mode].background }]}>
        <ActivityIndicator size="large" color={Colors.brandGreen} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
