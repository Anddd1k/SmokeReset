import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../config/colors';

interface PlusButtonProps {
  onPress: () => void;
  disabled?: boolean;
  actionLabel?: string;
}

export const PlusButton: React.FC<PlusButtonProps> = ({ onPress, disabled, actionLabel }) => {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Ionicons name="add" size={26} color="#FFFFFF" style={{ marginRight: actionLabel ? 6 : 0 }} />
      {actionLabel ? (
        <Text style={styles.label}>{actionLabel}</Text>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    height: 64,
    minWidth: 160,
    paddingHorizontal: 28,
    borderRadius: 32,
    backgroundColor: Colors.brandGreen,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: Colors.brandGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  disabled: {
    opacity: 0.4,
  },
});
