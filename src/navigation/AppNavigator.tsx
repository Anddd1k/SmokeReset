import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { usePlanStore } from '../store/usePlanStore';
import { Colors } from '../config/colors';

import WelcomeScreen from '../screens/WelcomeScreen';
import OnboardingCarouselScreen from '../screens/OnboardingCarouselScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import DashboardScreen from '../screens/DashboardScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const { mode } = useThemeStore();
  const colors = Colors[mode];

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';
          if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Analytics') iconName = focused ? 'bar-chart' : 'bar-chart-outline';
          else if (route.name === 'Settings') iconName = focused ? 'settings' : 'settings-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.accentGreen,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.cardBorder,
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function OnboardingFlowWrapper() {
  const [onboardingStage, setOnboardingStage] = useState<'welcome' | 'carousel' | 'quiz'>('welcome');

  if (onboardingStage === 'welcome') {
    return <WelcomeScreen onStart={() => setOnboardingStage('carousel')} />;
  }

  if (onboardingStage === 'carousel') {
    return (
      <OnboardingCarouselScreen
        onFinish={() => setOnboardingStage('quiz')}
        onBackToWelcome={() => setOnboardingStage('welcome')}
      />
    );
  }

  return <OnboardingScreen />;
}

export default function AppNavigator() {
  const { plan } = usePlanStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!plan ? (
          <Stack.Screen name="OnboardingFlow" component={OnboardingFlowWrapper} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
