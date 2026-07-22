import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useThemeStore } from '../store/useThemeStore';
import { useLanguageStore } from '../store/useLanguageStore';
import { useAuthStore } from '../store/useAuthStore';
import { usePlanStore } from '../store/usePlanStore';
import { useQuizStore } from '../store/useQuizStore';
import { useDailyStore } from '../store/useDailyStore';
import { Colors } from '../config/colors';
import { Header } from '../components/Header';
import '../i18n';

export default function SettingsScreen() {
  const { t, i18n } = useTranslation();
  const { mode, setTheme } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const { isAuthenticated, isSyncing } = useAuthStore();
  const { clearPlan } = usePlanStore();
  const { resetQuiz } = useQuizStore();
  const colors = Colors[mode];

  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const handleAdjustPlan = () => {
    resetQuiz();
    clearPlan();
  };

  const handleResetData = () => {
    Alert.alert(
      t('settings.resetWarningTitle'),
      t('settings.resetWarningMessage'),
      [
        { text: t('general.cancel'), style: 'cancel' },
        { 
          text: t('settings.reset'), 
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            clearPlan();
            resetQuiz();
            // In a real app, also clear logs from daily store
          }
        }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header title={t('settings.title')} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>{t('settings.theme')}</Text>
          <View style={styles.row}>
            <TouchableOpacity 
              style={[styles.card, { backgroundColor: colors.card, borderColor: mode === 'light' ? Colors.brandGreen : colors.border }]}
              onPress={() => setTheme('light')}
            >
              <Ionicons name="sunny-outline" size={24} color={mode === 'light' ? Colors.brandGreen : colors.textPrimary} />
              <Text style={{ color: colors.textPrimary, marginTop: 8 }}>{t('settings.lightMode')}</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.card, { backgroundColor: colors.card, borderColor: mode === 'dark' ? Colors.brandGreen : colors.border }]}
              onPress={() => setTheme('dark')}
            >
              <Ionicons name="moon-outline" size={24} color={mode === 'dark' ? Colors.brandGreen : colors.textPrimary} />
              <Text style={{ color: colors.textPrimary, marginTop: 8 }}>{t('settings.darkMode')}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>{t('settings.language')}</Text>
          <View style={styles.langRow}>
            {['en', 'ru', 'de', 'fr'].map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.pill,
                  { backgroundColor: language === lang ? Colors.brandGreen : colors.card, borderColor: colors.border }
                ]}
                onPress={() => handleLanguageSelect(lang)}
              >
                <Text style={{ color: language === lang ? '#FFF' : colors.textPrimary, fontWeight: 'bold' }}>
                  {lang.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>{t('settings.account')}</Text>
          <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.card }]}>
            <Ionicons name="logo-google" size={24} color={colors.textPrimary} />
            <Text style={[styles.actionText, { color: colors.textPrimary }]}>{t('settings.signIn')}</Text>
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <Ionicons name={isAuthenticated ? 'cloud-done-outline' : 'cloud-offline-outline'} size={20} color={colors.textSecondary} />
            <Text style={{ color: colors.textSecondary, marginLeft: 8 }}>
              {isAuthenticated ? (isSyncing ? 'Syncing...' : 'Synced') : 'Not Synced'}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>{t('settings.plan')}</Text>
          <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.card, marginBottom: 12 }]} onPress={handleAdjustPlan}>
            <Ionicons name="options-outline" size={24} color={colors.textPrimary} />
            <Text style={[styles.actionText, { color: colors.textPrimary }]}>{t('settings.adjustPlan')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionRow, { backgroundColor: colors.card }]} onPress={handleResetData}>
            <Ionicons name="trash-outline" size={24} color={Colors.accent.red} />
            <Text style={[styles.actionText, { color: Colors.accent.red }]}>{t('settings.resetPlan')}</Text>
          </TouchableOpacity>
        </View>
        
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16 },
  section: { marginBottom: 32 },
  sectionLabel: { fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 16 },
  card: { flex: 1, alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 2 },
  langRow: { flexDirection: 'row', gap: 12 },
  pill: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, borderWidth: 1 },
  actionRow: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12 },
  actionText: { fontSize: 16, fontWeight: '500', marginLeft: 12 }
});
