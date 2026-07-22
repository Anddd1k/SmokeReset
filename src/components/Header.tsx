import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { Colors } from '../config/colors';

interface HeaderProps {
  title: string;
  showSync?: boolean;
  isSynced?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ title, showSync, isSynced }) => {
  const { mode, toggleTheme } = useThemeStore();
  const themeColors = Colors[mode];
  const textColor = themeColors.textPrimary || themeColors.text;

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: textColor }]}>{title}</Text>
      
      <View style={styles.rightContainer}>
        {showSync && (
          <View style={styles.syncContainer}>
            <Ionicons 
              name={isSynced ? "cloud-done" : "cloud-offline"} 
              size={24} 
              color={isSynced ? Colors.brandGreen : themeColors.textSecondary} 
            />
            <View style={[
              styles.syncDot, 
              { backgroundColor: isSynced ? Colors.brandGreen : (Colors.accent?.red || '#E74C3C') }
            ]} />
          </View>
        )}
        
        <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
          <Ionicons 
            name={mode === 'dark' ? 'moon' : 'sunny'} 
            size={24} 
            color={textColor} 
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  syncContainer: {
    position: 'relative',
    marginRight: 16,
  },
  syncDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#FFF',
  },
  themeToggle: {
    padding: 4,
  },
});
