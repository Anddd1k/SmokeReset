import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuizStore } from '../store/useQuizStore';
import { usePlanStore } from '../store/usePlanStore';
import { useThemeStore } from '../store/useThemeStore';
import { useLanguageStore } from '../store/useLanguageStore';
import { useAuthStore } from '../store/useAuthStore';
import { Colors } from '../config/colors';
import { STORAGE_KEYS } from '../config/constants';
import { getTodayDateString, generateId } from '../utils/date';
import { generatePlan } from '../utils/stepdown';
import { QuizAnswers, AddictionType } from '../types';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const { t, i18n } = useTranslation();
  const { currentStep, setStep, answers, updateAnswers, nextStep, prevStep, completeQuiz } = useQuizStore();
  const { setPlan } = usePlanStore();
  const { mode, setTheme } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const { setUser } = useAuthStore();
  const colors = Colors[mode];
  const isDark = mode === 'dark';

  // Video and animation state
  const [videoFinished, setVideoFinished] = useState(false);
  const logoAnim = useRef(new Animated.Value(0)).current; // 0 = center, 1 = shifted up
  const fadeAnim = useRef(new Animated.Value(0)).current; // options fade in

  useEffect(() => {
    if (videoFinished) {
      Animated.parallel([
        Animated.timing(logoAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          delay: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [videoFinished]);

  const handleVideoPlaybackStatus = (status: any) => {
    if (status.didJustFinish || (status.positionMillis && status.positionMillis > 3000)) {
      setVideoFinished(true);
    }
  };

  const handleSkipVideo = () => {
    setVideoFinished(true);
  };

  const handleLanguageSelect = (lang: 'en' | 'ru' | 'de' | 'fr') => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  const handleGoogleSignIn = () => {
    setUser({
      uid: 'user_google_123',
      email: 'user@example.com',
      displayName: 'SmokeReset User',
      photoURL: null,
      createdAt: new Date().toISOString(),
      lastSyncAt: new Date().toISOString(),
    });
    nextStep();
  };

  const handleStartPlan = async () => {
    const addictionType = answers.addictionType || 'VAPE';
    const defaultBaseline = addictionType === 'VAPE' ? 300 : 20;

    const finalAnswers: QuizAnswers = {
      addictionType,
      deviceName: answers.deviceName,
      puffsPerRefill: answers.puffsPerRefill,
      productCost: answers.productCost || 10,
      dailyBaseline: answers.dailyBaseline && answers.dailyBaseline > 0 ? answers.dailyBaseline : defaultBaseline,
      goalDays: Math.max(14, Math.min(90, answers.goalDays || 30)),
    };

    completeQuiz();
    const planLimits = generatePlan(finalAnswers, getTodayDateString());
    const plan = {
      id: generateId(),
      createdAt: getTodayDateString(),
      quizAnswers: finalAnswers,
      dailyLimits: planLimits,
      totalDays: finalAnswers.goalDays,
      status: 'active' as const,
    };
    setPlan(plan);
    await AsyncStorage.setItem(STORAGE_KEYS.PLAN, JSON.stringify(plan));
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
  };

  // ─── STEP -1: Video Intro + Animated Logo + Language & Theme Selector ─────────
  const renderVideoIntro = () => {
    const logoTranslateY = logoAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [60, 0],
    });

    return (
      <View style={styles.fullScreenContainer}>
        {!videoFinished ? (
          <View style={styles.videoWrapper}>
            <Video
              source={require('../../assets/intro.mp4')}
              style={styles.fullVideo}
              resizeMode={ResizeMode.COVER}
              shouldPlay
              isMuted
              onPlaybackStatusUpdate={handleVideoPlaybackStatus}
            />
            <TouchableOpacity style={styles.skipVideoBtn} onPress={handleSkipVideo}>
              <Text style={styles.skipVideoText}>{t('general.skip', 'Пропустить')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.introScrollContent}>
            {/* Animated Logo moving up */}
            <Animated.View style={[styles.logoAnimatedContainer, { transform: [{ translateY: logoTranslateY }] }]}>
              <Image
                source={require('../../assets/logo.png')}
                style={styles.introLogoImage}
                resizeMode="contain"
              />
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{t('common.tagline')}</Text>
            </Animated.View>

            {/* Options Fade In: Language & Theme Selection */}
            <Animated.View style={[styles.optionsContainer, { opacity: fadeAnim }]}>
              {/* Language Selection */}
              <Text style={[styles.sectionHeading, { color: colors.textPrimary }]}>
                {t('settings.language', 'Язык')}
              </Text>
              <View style={styles.langGrid}>
                {[
                  { code: 'ru', label: 'RU', name: 'Русский' },
                  { code: 'en', label: 'EN', name: 'English' },
                  { code: 'de', label: 'DE', name: 'Deutsch' },
                  { code: 'fr', label: 'FR', name: 'Français' },
                ].map((item) => {
                  const isSelected = (language || i18n.language) === item.code;
                  return (
                    <TouchableOpacity
                      key={item.code}
                      style={[
                        styles.langPillLarge,
                        { backgroundColor: colors.card, borderColor: colors.cardBorder },
                        isSelected && { borderColor: Colors.brandGreen, backgroundColor: isDark ? '#1a2e23' : '#eafaf1', borderWidth: 2 },
                      ]}
                      onPress={() => handleLanguageSelect(item.code as any)}
                    >
                      <View style={[styles.badgeCircle, { backgroundColor: isSelected ? Colors.brandGreen : colors.cardBorder }]}>
                        <Text style={[styles.badgeText, { color: isSelected ? '#FFF' : colors.textPrimary }]}>
                          {item.label}
                        </Text>
                      </View>
                      <Text style={[styles.langPillText, { color: isSelected ? Colors.brandGreen : colors.textPrimary }]}>
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Theme Selection */}
              <Text style={[styles.sectionHeading, { color: colors.textPrimary, marginTop: 24 }]}>
                {t('settings.theme', 'Тема оформления')}
              </Text>
              <View style={styles.themeRow}>
                <TouchableOpacity
                  style={[
                    styles.themeCard,
                    { backgroundColor: colors.card, borderColor: mode === 'light' ? Colors.brandGreen : colors.cardBorder },
                    mode === 'light' && { borderWidth: 2, backgroundColor: '#eafaf1' },
                  ]}
                  onPress={() => setTheme('light')}
                >
                  <Ionicons name="sunny-outline" size={28} color={mode === 'light' ? Colors.brandGreen : colors.textPrimary} />
                  <Text style={[styles.themeCardText, { color: colors.textPrimary }]}>
                    {t('settings.lightMode', 'Светлая')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.themeCard,
                    { backgroundColor: colors.card, borderColor: mode === 'dark' ? Colors.brandGreen : colors.cardBorder },
                    mode === 'dark' && { borderWidth: 2, backgroundColor: '#1a2e23' },
                  ]}
                  onPress={() => setTheme('dark')}
                >
                  <Ionicons name="moon-outline" size={28} color={mode === 'dark' ? Colors.brandGreen : colors.textPrimary} />
                  <Text style={[styles.themeCardText, { color: colors.textPrimary }]}>
                    {t('settings.darkMode', 'Тёмная')}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Continue Button */}
              <TouchableOpacity
                style={[styles.primaryButton, { backgroundColor: Colors.brandGreen, marginTop: 36 }]}
                onPress={() => setStep(0)}
              >
                <Text style={styles.primaryButtonText}>{t('onboarding.letsBegin', 'Продолжить')}</Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        )}
      </View>
    );
  };

  // ─── STEP 0: Authentication / Sync Prompt ────────────────────────
  const renderAuthStep = () => (
    <View style={styles.stepContentCentered}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.stepLogoImage}
        resizeMode="contain"
      />

      <View style={[styles.authCard, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
        <Ionicons name="cloud-upload-outline" size={48} color={Colors.brandGreen} style={{ marginBottom: 16 }} />
        
        <Text style={[styles.authTitle, { color: colors.textPrimary }]}>
          {t('auth.cloudSyncTitle', 'Сохранение прогресса')}
        </Text>

        <Text style={[styles.authMessage, { color: colors.textSecondary }]}>
          {t(
            'auth.cloudSyncMessage',
            'Чтобы не потерять данные или использовать один аккаунт на разных устройствах — авторизуйтесь.'
          )}
        </Text>
      </View>

      {/* Google Auth Button */}
      <TouchableOpacity
        style={[styles.googleButton, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
        onPress={handleGoogleSignIn}
      >
        <Ionicons name="logo-google" size={22} color={colors.textPrimary} style={{ marginRight: 10 }} />
        <Text style={[styles.googleButtonText, { color: colors.textPrimary }]}>
          {t('settings.signIn', 'Войти через Google')}
        </Text>
      </TouchableOpacity>

      {/* Skip Button */}
      <TouchableOpacity style={styles.skipAuthBtn} onPress={nextStep}>
        <Text style={[styles.skipAuthText, { color: Colors.brandGreen }]}>
          {t('auth.skipForNow', 'Продолжить без авторизации')}
        </Text>
      </TouchableOpacity>
    </View>
  );

  // ─── STEP 1: Addiction Type ──────────────────────────────────────
  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.selectType')}</Text>
      {(['VAPE', 'CIGARETTES', 'IQOS'] as AddictionType[]).map((type) => {
        const icons = { VAPE: 'cloud-outline', CIGARETTES: 'flame-outline', IQOS: 'hardware-chip-outline' } as const;
        const isSelected = answers.addictionType === type;
        return (
          <TouchableOpacity
            key={type}
            style={[
              styles.card,
              { backgroundColor: colors.card, borderColor: colors.cardBorder },
              isSelected && { borderColor: Colors.brandGreen, backgroundColor: isDark ? '#1a2e23' : '#eafaf1', borderWidth: 2 }
            ]}
            onPress={() => updateAnswers({ addictionType: type })}
          >
            <Ionicons name={icons[type]} size={32} color={isSelected ? Colors.brandGreen : colors.textSecondary} />
            <Text style={[styles.cardText, { color: colors.textPrimary }]}>{t(`onboarding.${type.toLowerCase()}`)}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  // ─── STEP 2: Device Details (Vape Only) ──────────────────────────
  const renderStep2 = () => {
    if (answers.addictionType !== 'VAPE') {
      setTimeout(nextStep, 0);
      return null;
    }
    return (
      <View style={styles.stepContent}>
        <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.deviceName')}</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.textPrimary, borderColor: colors.cardBorder }]}
          placeholder={t('onboarding.deviceNamePlaceholder')}
          placeholderTextColor={colors.textTertiary}
          value={answers.deviceName || ''}
          onChangeText={(text) => updateAnswers({ deviceName: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.textPrimary, borderColor: colors.cardBorder, marginTop: 16 }]}
          placeholder={t('onboarding.puffsPerRefill')}
          placeholderTextColor={colors.textTertiary}
          keyboardType="numeric"
          value={answers.puffsPerRefill?.toString() || ''}
          onChangeText={(text) => {
            const num = parseInt(text, 10);
            updateAnswers({ puffsPerRefill: isNaN(num) ? 0 : num });
          }}
        />
      </View>
    );
  };

  // ─── STEP 3: Product Cost ─────────────────────────────────────────
  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.productCost')}</Text>
      <View style={styles.inputRow}>
        <Text style={[styles.currencySymbol, { color: colors.textPrimary }]}>¤</Text>
        <TextInput
          style={[styles.input, { flex: 1, backgroundColor: colors.card, color: colors.textPrimary, borderColor: colors.cardBorder }]}
          keyboardType="numeric"
          placeholder={t('onboarding.productCostPlaceholder')}
          placeholderTextColor={colors.textTertiary}
          value={answers.productCost?.toString() || ''}
          onChangeText={(text) => {
            const num = parseFloat(text);
            updateAnswers({ productCost: isNaN(num) ? 0 : num });
          }}
        />
      </View>
    </View>
  );

  // ─── STEP 4: Daily Usage Baseline ────────────────────────────────
  const renderStep4 = () => {
    if (answers.addictionType === 'VAPE') {
      return (
        <View style={styles.stepContent}>
          <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.dailyUsage')}</Text>
          {[
            { labelKey: 'vapeRange100', val: 150 },
            { labelKey: 'vapeRange200', val: 300 },
            { labelKey: 'vapeRange400', val: 500 },
            { labelKey: 'vapeRange600', val: 700 }
          ].map(range => {
            const isSelected = answers.dailyBaseline === range.val;
            return (
              <TouchableOpacity
                key={range.val}
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.cardBorder },
                  isSelected && { borderColor: Colors.brandGreen, backgroundColor: isDark ? '#1a2e23' : '#eafaf1', borderWidth: 2 }
                ]}
                onPress={() => updateAnswers({ dailyBaseline: range.val })}
              >
                <Text style={[styles.cardText, { color: colors.textPrimary }]}>{t(`onboarding.${range.labelKey}`)}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      );
    }
    return (
      <View style={styles.stepContent}>
        <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.dailyUsage')}</Text>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.textPrimary, borderColor: colors.cardBorder }]}
          placeholder={t('onboarding.cigarettesPerDay')}
          placeholderTextColor={colors.textTertiary}
          keyboardType="numeric"
          value={answers.dailyBaseline?.toString() || ''}
          onChangeText={(text) => {
            const num = parseInt(text, 10);
            updateAnswers({ dailyBaseline: isNaN(num) ? 0 : num });
          }}
        />
      </View>
    );
  };

  // ─── STEP 5: Goal Days Timeline ──────────────────────────────────
  const renderStep5 = () => {
    const goalDays = answers.goalDays || 30;
    return (
      <View style={styles.stepContent}>
        <Text style={[styles.stepTitle, { color: colors.textPrimary }]}>{t('onboarding.goalDaysLabel')}</Text>
        
        <View style={styles.goalRow}>
          <TouchableOpacity 
            onPress={() => updateAnswers({ goalDays: Math.max(14, goalDays - 1) })} 
            style={[styles.goalBtn, { backgroundColor: Colors.brandGreen }]}
          >
            <Text style={styles.goalBtnText}>-</Text>
          </TouchableOpacity>

          <TextInput
            style={[styles.goalInput, { color: colors.textPrimary, borderColor: colors.cardBorder, backgroundColor: colors.card }]}
            keyboardType="numeric"
            value={goalDays.toString()}
            onChangeText={(text) => {
              const val = parseInt(text, 10);
              if (!isNaN(val)) {
                updateAnswers({ goalDays: val });
              } else if (text === '') {
                updateAnswers({ goalDays: 0 });
              }
            }}
            onBlur={() => {
              const clamped = Math.max(14, Math.min(90, goalDays || 30));
              updateAnswers({ goalDays: clamped });
            }}
          />

          <TouchableOpacity 
            onPress={() => updateAnswers({ goalDays: Math.min(90, goalDays + 1) })} 
            style={[styles.goalBtn, { backgroundColor: Colors.brandGreen }]}
          >
            <Text style={styles.goalBtnText}>+</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.estimatedDate, { color: colors.textSecondary }]}>
          {t('onboarding.estimatedCompletion', { days: goalDays })}
        </Text>

        <TouchableOpacity 
          style={[styles.primaryButton, { backgroundColor: Colors.brandGreen, marginTop: 40 }]} 
          onPress={handleStartPlan}
        >
          <Text style={styles.primaryButtonText}>{t('onboarding.startPlan')}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // ─── STEP ROUTING ────────────────────────────────────────────────
  if (currentStep === -1) {
    return renderVideoIntro();
  }

  const stepsMap: Record<number, () => React.ReactNode> = {
    0: renderAuthStep,
    1: renderStep1,
    2: renderStep2,
    3: renderStep3,
    4: renderStep4,
    5: renderStep5,
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {stepsMap[currentStep] ? stepsMap[currentStep]() : renderAuthStep()}
      </ScrollView>
      {currentStep > 0 && (
        <View style={[styles.navBar, { borderTopColor: colors.cardBorder }]}>
          <TouchableOpacity onPress={prevStep} style={styles.navBtn}>
            <Text style={{ color: Colors.brandGreen, fontWeight: 'bold', fontSize: 16 }}>{t('onboarding.back')}</Text>
          </TouchableOpacity>
          <View style={styles.dots}>
            {[1, 2, 3, 4, 5].map(step => (
              <View key={step} style={[styles.dot, { backgroundColor: currentStep === step ? Colors.brandGreen : colors.cardBorder }]} />
            ))}
          </View>
          <TouchableOpacity onPress={nextStep} style={styles.navBtn}>
            <Text style={{ color: Colors.brandGreen, fontWeight: 'bold', fontSize: 16 }}>{t('onboarding.next')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  fullScreenContainer: { flex: 1 },
  videoWrapper: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  fullVideo: { width: '100%', height: '100%' },
  skipVideoBtn: { position: 'absolute', top: 48, right: 24, backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
  skipVideoText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  introScrollContent: { padding: 24, alignItems: 'center', justifyContent: 'center', flexGrow: 1 },
  logoAnimatedContainer: { alignItems: 'center', marginBottom: 24 },
  introLogoImage: { width: 240, height: 120 },
  subtitle: { fontSize: 13, fontWeight: '600', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 },
  optionsContainer: { width: '100%', alignItems: 'center' },
  sectionHeading: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  langGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', width: '100%' },
  langPillLarge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 20, borderWidth: 1, width: '45%' },
  badgeCircle: { width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  badgeText: { fontSize: 11, fontWeight: 'bold' },
  langPillText: { fontSize: 14, fontWeight: '600' },
  themeRow: { flexDirection: 'row', gap: 12, width: '100%', justifyContent: 'center' },
  themeCard: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 16, borderWidth: 1, gap: 10 },
  themeCardText: { fontSize: 16, fontWeight: 'bold' },
  primaryButton: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 16, width: '100%', alignItems: 'center', elevation: 4 },
  primaryButtonText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  stepContentCentered: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  stepLogoImage: { width: 200, height: 100, marginBottom: 24 },
  authCard: { padding: 24, borderRadius: 20, borderWidth: 1, alignItems: 'center', marginBottom: 32, width: '100%' },
  authTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' },
  authMessage: { fontSize: 15, textAlign: 'center', lineHeight: 24 },
  googleButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 16, borderWidth: 1, width: '100%', marginBottom: 16, elevation: 2 },
  googleButtonText: { fontSize: 16, fontWeight: 'bold' },
  skipAuthBtn: { paddingVertical: 12, paddingHorizontal: 24 },
  skipAuthText: { fontSize: 15, fontWeight: 'bold' },
  stepContent: { padding: 24, flex: 1, justifyContent: 'center' },
  stepTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 16, marginBottom: 16, height: 80, borderWidth: 1 },
  cardText: { fontSize: 18, marginLeft: 16, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 12, padding: 16, fontSize: 16 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  currencySymbol: { fontSize: 24, marginRight: 12, fontWeight: 'bold' },
  goalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 24 },
  goalBtn: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  goalBtnText: { color: '#fff', fontSize: 28, fontWeight: 'bold', lineHeight: 30 },
  goalInput: { fontSize: 36, fontWeight: 'bold', marginHorizontal: 20, textAlign: 'center', borderWidth: 1, borderRadius: 16, width: 100, paddingVertical: 8 },
  estimatedDate: { textAlign: 'center', fontSize: 15, fontWeight: '500' },
  navBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1 },
  navBtn: { padding: 8 },
  dots: { flexDirection: 'row' },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 4 },
});
