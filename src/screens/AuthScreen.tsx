import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { Colors } from '../config/colors';

interface AuthScreenProps {
  onContinue: () => void;
}

export default function AuthScreen({ onContinue }: AuthScreenProps) {
  const { t } = useTranslation();
  const { mode } = useThemeStore();
  const { setUser } = useAuthStore();
  const colors = Colors[mode];

  const handleGoogleSignIn = async () => {
    // In production, triggers native Google Sign-In / Firebase Auth
    // Mock user profile for immediate testing:
    setUser({
      uid: 'user_google_123',
      email: 'user@example.com',
      displayName: 'SmokeReset User',
      photoURL: null,
      createdAt: new Date().toISOString(),
      lastSyncAt: new Date().toISOString(),
    });
    onContinue();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Brand Logo */}
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />

        <View style={styles.card}>
          <Ionicons name="cloud-upload-outline" size={56} color={Colors.brandGreen} style={styles.icon} />
          
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {t('auth.cloudSyncTitle', 'Сохранение прогресса')}
          </Text>
          
          <Text style={[styles.message, { color: colors.textSecondary }]}>
            {t(
              'auth.cloudSyncMessage',
              'Чтобы не потерять данные или использовать один аккаунт на разных устройствах — авторизуйтесь.'
            )}
          </Text>
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={[styles.googleButton, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
          onPress={handleGoogleSignIn}
        >
          <Ionicons name="logo-google" size={24} color={colors.textPrimary} style={{ marginRight: 12 }} />
          <Text style={[styles.googleButtonText, { color: colors.textPrimary }]}>
            {t('settings.signIn', 'Войти через Google')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.skipButton}
          onPress={onContinue}
        >
          <Text style={[styles.skipButtonText, { color: Colors.brandGreen }]}>
            {t('auth.skipForNow', 'Продолжить без авторизации')}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  logoImage: { width: 220, height: 110, marginBottom: 32 },
  card: { padding: 24, borderRadius: 20, alignItems: 'center', marginBottom: 40, width: '100%' },
  icon: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  message: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    width: '100%',
    marginBottom: 16,
    elevation: 2,
  },
  googleButtonText: { fontSize: 16, fontWeight: 'bold' },
  skipButton: { paddingVertical: 12, paddingHorizontal: 24 },
  skipButtonText: { fontSize: 15, fontWeight: 'bold' },
});
