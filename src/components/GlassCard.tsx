import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing, shadows } from '../theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  intensity?: number;
  variant?: 'blur' | 'gradient' | 'solid';
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  onPress,
  intensity = 20,
  variant = 'gradient',
}) => {
  const Content = () => {
    if (variant === 'blur') {
      return (
        <BlurView intensity={intensity} style={[styles.card, style]} tint="dark">
          <View style={styles.content}>{children}</View>
        </BlurView>
      );
    }

    if (variant === 'solid') {
      return (
        <View style={[styles.card, styles.solidCard, style]}>
          {children}
        </View>
      );
    }

    return (
      <LinearGradient
        colors={[
          'rgba(245, 240, 232, 0.12)',
          'rgba(245, 240, 232, 0.04)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, style]}
      >
        <View style={styles.gradientOverlay}>
          {children}
        </View>
      </LinearGradient>
    );
  };

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        <Content />
      </TouchableOpacity>
    );
  }

  return <Content />;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.ui.border,
    overflow: 'hidden',
    ...shadows.md,
  },
  solidCard: {
    backgroundColor: colors.background.card,
    padding: spacing.lg,
  },
  content: {
    padding: spacing.lg,
  },
  gradientOverlay: {
    padding: spacing.lg,
    backgroundColor: 'rgba(10, 46, 35, 0.4)',
  },
});

export default GlassCard;

