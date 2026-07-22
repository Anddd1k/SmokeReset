import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  FlatList,
  Animated,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/colors';

const { width, height } = Dimensions.get('window');

interface OnboardingCarouselScreenProps {
  onFinish: () => void;
  onBackToWelcome?: () => void;
}

interface SlideData {
  id: number;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  highlightColor: string;
  text: string;
  mockupType: 'chart' | 'counter' | 'timeline' | 'widget';
}

const SLIDES: SlideData[] = [
  {
    id: 0,
    titlePrefix: 'SmokeReset поможет бросить ',
    titleHighlight: 'без усилий и навсегда',
    titleSuffix: '',
    highlightColor: Colors.accentGreen,
    text: 'Резкий отказ почти всегда приводит к срыву. Мы используем метод постепенного бросания, чтобы организм успевал адаптироваться и не испытывал стресса.',
    mockupType: 'chart',
  },
  {
    id: 1,
    titlePrefix: '',
    titleHighlight: 'Отмечайте затяжки',
    titleSuffix: ' и не превышайте дневной лимит',
    highlightColor: Colors.slateBlue,
    text: 'В отличие от резкого отказа, вы не будете ощущать лишений и сильных ограничений — соблюдать лимит будет нетрудно, а видеть ежедневный прогресс — бесценно!',
    mockupType: 'counter',
  },
  {
    id: 2,
    titlePrefix: 'Каждый день лимит ',
    titleHighlight: 'будет уменьшаться',
    titleSuffix: ', пока вы не бросите!',
    highlightColor: Colors.accentGreen,
    text: 'Процесс может идти как плавно, так и немного интенсивней — это зависит от желаемого срока отказа и силы вашей привычки.',
    mockupType: 'timeline',
  },
  {
    id: 3,
    titlePrefix: 'Быстрый доступ ',
    titleHighlight: 'в один клик',
    titleSuffix: ' с виджетами и уведомлениями',
    highlightColor: Colors.slateBlue,
    text: 'Фиксируйте затяжки в один клик прямо с рабочего стола или шторки уведомлений, не тратя время на вход в приложение.',
    mockupType: 'widget',
  },
];

export default function OnboardingCarouselScreen({ onFinish, onBackToWelcome }: OnboardingCarouselScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const nextIdx = currentIndex + 1;
      flatListRef.current?.scrollToIndex({ index: nextIdx, animated: true });
      setCurrentIndex(nextIdx);
    } else {
      onFinish();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevIdx = currentIndex - 1;
      flatListRef.current?.scrollToIndex({ index: prevIdx, animated: true });
      setCurrentIndex(prevIdx);
    } else if (onBackToWelcome) {
      onBackToWelcome();
    }
  };

  const renderPhoneMockup = (type: SlideData['mockupType']) => {
    return (
      <View style={styles.phoneFrame}>
        {/* Phone Notch & Speaker */}
        <View style={styles.phoneSpeakerNotch} />

        {/* Screen Content Inside Phone */}
        <View style={styles.phoneInnerScreen}>
          {/* Header Bar Mockup */}
          <View style={styles.mockHeader}>
            <View style={styles.mockTimeDot} />
            <Text style={styles.mockAppTitle}>SmokeReset</Text>
            <View style={styles.mockBatteryDot} />
          </View>

          {type === 'chart' && (
            <View style={styles.mockContentContainer}>
              <Text style={styles.mockCardTitle}>План сокращения</Text>
              <View style={styles.chartBox}>
                {/* Visual Reduction Curve SVG/View Representation */}
                <View style={styles.chartLineContainer}>
                  <View style={[styles.chartBar, { height: '85%', backgroundColor: Colors.slateBlue }]} />
                  <View style={[styles.chartBar, { height: '65%', backgroundColor: Colors.slateBlue }]} />
                  <View style={[styles.chartBar, { height: '45%', backgroundColor: Colors.accentGreen }]} />
                  <View style={[styles.chartBar, { height: '30%', backgroundColor: Colors.accentGreen }]} />
                  <View style={[styles.chartBar, { height: '15%', backgroundColor: Colors.accentGreen }]} />
                </View>
                <View style={styles.chartLabelRow}>
                  <Text style={styles.chartLabel}>Неделя 1</Text>
                  <Text style={styles.chartLabel}>Неделя 2</Text>
                  <Text style={styles.chartLabel}>Цель</Text>
                </View>
              </View>
              <View style={styles.mockBadgeRow}>
                <Ionicons name="trending-down" size={16} color={Colors.accentGreen} />
                <Text style={styles.mockBadgeText}>-40% затяжек за 10 дней</Text>
              </View>
            </View>
          )}

          {type === 'counter' && (
            <View style={styles.mockContentContainer}>
              <Text style={styles.mockCardTitle}>Лимит на сегодня</Text>
              <View style={styles.counterCircle}>
                <Text style={styles.counterNumber}>14 / 25</Text>
                <Text style={styles.counterSub}>затяжек</Text>
              </View>
              <TouchableOpacity activeOpacity={0.9} style={styles.plusPuffButton}>
                <Ionicons name="add" size={20} color="#FFF" />
                <Text style={styles.plusPuffText}>+1 Затяжка</Text>
              </TouchableOpacity>
            </View>
          )}

          {type === 'timeline' && (
            <View style={styles.mockContentContainer}>
              <Text style={styles.mockCardTitle}>Прогресс снижения</Text>
              <View style={styles.timelineList}>
                <View style={styles.timelineRow}>
                  <Ionicons name="checkmark-circle" size={18} color={Colors.accentGreen} />
                  <Text style={styles.timelineDay}>День 1: 30 затяжек</Text>
                </View>
                <View style={styles.timelineRow}>
                  <Ionicons name="checkmark-circle" size={18} color={Colors.accentGreen} />
                  <Text style={styles.timelineDay}>День 5: 22 затяжки</Text>
                </View>
                <View style={styles.timelineRowActive}>
                  <Ionicons name="radio-button-on" size={18} color={Colors.slateBlue} />
                  <Text style={styles.timelineDayActive}>Сегодня: 18 затяжек</Text>
                </View>
                <View style={styles.timelineRow}>
                  <Ionicons name="ellipse-outline" size={18} color="#94A3B8" />
                  <Text style={styles.timelineDayDim}>День 14: 10 затяжек</Text>
                </View>
              </View>
            </View>
          )}

          {type === 'widget' && (
            <View style={styles.mockContentContainer}>
              <Text style={styles.mockCardTitle}>Виджет рабочего стола</Text>
              <View style={styles.widgetCard}>
                <View style={styles.widgetHeader}>
                  <Ionicons name="leaf" size={16} color={Colors.accentGreen} />
                  <Text style={styles.widgetTitle}>SmokeReset Quick</Text>
                </View>
                <View style={styles.widgetBody}>
                  <Text style={styles.widgetCount}>14/25</Text>
                  <TouchableOpacity style={styles.widgetTapBtn}>
                    <Ionicons name="add-circle" size={28} color={Colors.slateBlue} />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.notificationTile}>
                <Ionicons name="notifications" size={16} color={Colors.slateBlue} />
                <Text style={styles.notifText}>Шторка: «Быстрый плюс»</Text>
              </View>
            </View>
          )}
        </View>
      </View>
    );
  };

  const renderSlideItem = ({ item }: { item: SlideData }) => {
    return (
      <View style={{ width, flex: 1 }}>
        {/* Upper Half (55% height): Phone Mockup Showcase */}
        <View style={styles.upperHalf}>
          {renderPhoneMockup(item.mockupType)}
        </View>

        {/* Lower Half (45% height): Text content */}
        <View style={styles.lowerHalf}>
          <Text style={styles.slideTitle}>
            {item.titlePrefix}
            <Text style={{ color: item.highlightColor, fontWeight: '800' }}>
              {item.titleHighlight}
            </Text>
            {item.titleSuffix}
          </Text>

          <Text style={styles.slideBody}>{item.text}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9F8" />

      {/* Top Header Controls: Back & Skip */}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={handlePrev} style={styles.iconNavBtn}>
          <Ionicons name="chevron-back" size={24} color="#1E293B" />
        </TouchableOpacity>

        <TouchableOpacity onPress={onFinish} style={styles.skipBtn}>
          <Text style={styles.skipText}>Пропустить</Text>
        </TouchableOpacity>
      </View>

      {/* 4 Slides Horizontal Carousel */}
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / width);
          setCurrentIndex(idx);
        }}
        renderItem={renderSlideItem}
      />

      {/* Bottom Footer Controls: Page Indicators & "Далее" Button */}
      <View style={styles.footerControls}>
        {/* Page Indicators (4 dots) */}
        <View style={styles.indicatorsRow}>
          {SLIDES.map((_, index) => {
            const isActive = currentIndex === index;
            return (
              <View
                key={index}
                style={[
                  styles.dotBase,
                  isActive ? styles.dotActive : styles.dotInactive,
                ]}
              />
            );
          })}
        </View>

        {/* "Далее" Action Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.nextButtonTouch}
          onPress={handleNext}
        >
          <LinearGradient
            colors={[Colors.accentGreen, '#5B8F6B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.nextButton}
          >
            <Text style={styles.nextButtonText}>
              {currentIndex === SLIDES.length - 1 ? 'Начать путь' : 'Далее'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9F8',
  },
  headerBar: {
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  iconNavBtn: {
    padding: 6,
  },
  skipBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  skipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  upperHalf: {
    height: height * 0.52,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 8,
  },
  phoneFrame: {
    width: width * 0.62,
    height: height * 0.46,
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    borderWidth: 6,
    borderColor: '#1E293B',
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    overflow: 'hidden',
    alignItems: 'center',
  },
  phoneSpeakerNotch: {
    width: 60,
    height: 12,
    backgroundColor: '#1E293B',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    zIndex: 5,
  },
  phoneInnerScreen: {
    flex: 1,
    width: '100%',
    backgroundColor: '#F8FAFC',
    padding: 12,
  },
  mockHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    marginTop: 4,
  },
  mockTimeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accentGreen,
  },
  mockAppTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.slateBlue,
    textTransform: 'uppercase',
  },
  mockBatteryDot: {
    width: 10,
    height: 6,
    borderRadius: 2,
    backgroundColor: Colors.slateBlue,
  },
  mockContentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
    textAlign: 'center',
  },
  chartBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  chartLineContainer: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingBottom: 4,
  },
  chartBar: {
    width: 16,
    borderRadius: 8,
  },
  chartLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 6,
  },
  chartLabel: {
    fontSize: 9,
    color: '#64748B',
    fontWeight: '500',
  },
  mockBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: 'rgba(114, 169, 130, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mockBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.accentGreen,
    marginLeft: 4,
  },
  counterCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 5,
    borderColor: Colors.slateBlue,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
  },
  counterNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  counterSub: {
    fontSize: 10,
    color: '#64748B',
  },
  plusPuffButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accentGreen,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  plusPuffText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '700',
    marginLeft: 4,
  },
  timelineList: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  timelineRowActive: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    backgroundColor: 'rgba(106, 142, 174, 0.12)',
    padding: 4,
    borderRadius: 8,
  },
  timelineDay: {
    fontSize: 10,
    color: '#64748B',
    marginLeft: 6,
  },
  timelineDayActive: {
    fontSize: 10,
    color: Colors.slateBlue,
    fontWeight: '700',
    marginLeft: 6,
  },
  timelineDayDim: {
    fontSize: 10,
    color: '#94A3B8',
    marginLeft: 6,
  },
  widgetCard: {
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 8,
  },
  widgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  widgetTitle: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E293B',
    marginLeft: 4,
  },
  widgetBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  widgetCount: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.slateBlue,
  },
  widgetTapBtn: {
    padding: 2,
  },
  notificationTile: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(106, 142, 174, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    width: '100%',
  },
  notifText: {
    fontSize: 10,
    color: Colors.slateBlue,
    fontWeight: '600',
    marginLeft: 6,
  },
  lowerHalf: {
    height: height * 0.36,
    paddingHorizontal: 28,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 12,
  },
  slideTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 12,
  },
  slideBody: {
    fontSize: 14,
    fontWeight: '400',
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  footerControls: {
    height: 80,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  indicatorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotBase: {
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  dotActive: {
    width: 24, // Extended pill shape in #72A982 per design details
    backgroundColor: Colors.accentGreen,
  },
  dotInactive: {
    width: 8, // Small circles in #CBD5E1 per design details
    backgroundColor: Colors.inactiveDot,
  },
  nextButtonTouch: {
    shadowColor: Colors.accentGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  nextButton: {
    height: 48,
    paddingHorizontal: 24,
    borderRadius: 24, // Pill-shaped button per design details
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
