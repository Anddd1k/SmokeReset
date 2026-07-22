import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';

interface UndoButtonProps {
  onPress: () => void;
  disabled: boolean;
}

export const UndoButton: React.FC<UndoButtonProps> = ({ onPress, disabled }) => {
  const { mode } = useThemeStore();
  const { t } = useTranslation();
  const themeColors = Colors[mode];

  const borderColor = disabled ? themeColors.textSecondary : Colors.brandBlue;
  const textColor = disabled ? themeColors.textSecondary : (themeColors.textPrimary || themeColors.text);

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { borderColor },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Ionicons name="arrow-undo" size={16} color={textColor} style={styles.icon} />
      <Text style={[styles.text, { color: textColor }]}>
        {disabled ? t('dashboard.undoUsed', 'Undo Used') : t('dashboard.undo', 'Undo')}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
  },
  disabled: {
    opacity: 0.5,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
