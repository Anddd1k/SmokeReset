import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';

interface LimitWarningModalProps {
  visible: boolean;
  onDismiss: () => void;
}

export const LimitWarningModal: React.FC<LimitWarningModalProps> = ({ visible, onDismiss }) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.card, 
          { backgroundColor: themeColors.card, borderColor: Colors.accent?.red || '#E74C3C' }
        ]}>
          <Ionicons name="leaf-outline" size={64} color={Colors.brandGreen} style={styles.icon} />
          
          <Text style={[styles.message, { color: textColor }]}>
            {t('dashboard.limitReached', "Limit reached for today. Take a deep breath — you've got this!")}
          </Text>

          <TouchableOpacity onPress={onDismiss} style={styles.button}>
            <Text style={[styles.buttonText, { color: Colors.brandGreen }]}>
              {t('common.dismiss', 'Dismiss')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '85%',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  icon: {
    marginBottom: 24,
  },
  message: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 32,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
