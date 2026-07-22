import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/colors';

const { width } = Dimensions.get('window');

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9F8" />
      
      {/* Top Section */}
      <View style={styles.topSection}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandBadgeText}>SmokeReset</Text>
        </View>
      </View>

      {/* Center Section */}
      <View style={styles.centerSection}>
        {/* App Logo Container with subtle 15% opacity gradient background */}
        <LinearGradient
          colors={['rgba(106, 142, 174, 0.15)', 'rgba(114, 169, 130, 0.15)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.logoContainer}
        >
          {/* Smoke-to-leaf motif graphic */}
          <View style={styles.iconWrapper}>
            <Ionicons name="leaf-outline" size={48} color={Colors.accentGreen} />
            <View style={styles.smokeDot} />
          </View>
        </LinearGradient>

        {/* Headline */}
        <Text style={styles.headline}>Поздравляем!</Text>

        {/* Subtitle with highlighted text */}
        <Text style={styles.subtitleContainer}>
          <Text style={styles.highlightText}>Вы на верном пути</Text>
          <Text style={styles.subtitleText}> — скоро привычка парить останется в прошлом!</Text>
        </Text>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.buttonTouch}
          onPress={onStart}
        >
          <LinearGradient
            colors={[Colors.accentGreen, '#5B8F6B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Начать</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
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
    justifyContent: 'space-between',
  },
  topSection: {
    paddingTop: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  brandBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(114, 169, 130, 0.12)',
  },
  brandBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accentGreen,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  centerSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  logoContainer: {
    width: 110,
    height: 110,
    borderRadius: 24, // 24dp corner radius per layout spec
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 36,
    shadowColor: Colors.slateBlue,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  smokeDot: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.slateBlue,
    opacity: 0.7,
  },
  headline: {
    fontSize: 28, // 28sp per layout spec
    fontWeight: '800',
    color: '#1E293B', // #1E293B primary text
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitleContainer: {
    textAlign: 'center',
    paddingHorizontal: 12,
    lineHeight: 24,
  },
  highlightText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.accentGreen, // Highlight "Вы на верном пути" in Accent Green
  },
  subtitleText: {
    fontSize: 16,
    fontWeight: '400',
    color: '#64748B', // Muted Gray-Blue text secondary
  },
  bottomSection: {
    paddingHorizontal: 20, // 20dp horizontal padding per spec
    paddingBottom: 36,
  },
  buttonTouch: {
    width: '100%',
    shadowColor: Colors.accentGreen,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryButton: {
    height: 56,
    borderRadius: 28, // Pill-shaped fully rounded corners (28dp radius)
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16, // 16sp per spec
    fontWeight: '700',
  },
});
