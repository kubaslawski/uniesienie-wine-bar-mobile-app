// Uniesienie Wine Bar - Typography
// Elegant serif and sans-serif combinations

import { StyleSheet, Platform } from 'react-native';
import { colors } from './colors';

export const fonts = {
  // Using system fonts that match the elegant aesthetic
  // On iOS: Georgia/Times New Roman for serif feel
  // We'll use system fonts optimized for each platform
  heading: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'Georgia',
  }),
  body: Platform.select({
    ios: 'Avenir',
    android: 'sans-serif',
    default: 'Avenir',
  }),
  accent: Platform.select({
    ios: 'Didot',
    android: 'serif',
    default: 'Didot',
  }),
};

export const typography = StyleSheet.create({
  // Headings
  h1: {
    fontFamily: fonts.heading,
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: 4,
    color: colors.text.primary,
    textTransform: 'uppercase',
  },
  h2: {
    fontFamily: fonts.heading,
    fontSize: 32,
    fontWeight: '400',
    letterSpacing: 3,
    color: colors.text.primary,
  },
  h3: {
    fontFamily: fonts.heading,
    fontSize: 24,
    fontWeight: '400',
    letterSpacing: 2,
    color: colors.text.primary,
  },
  h4: {
    fontFamily: fonts.accent,
    fontSize: 20,
    fontWeight: '400',
    letterSpacing: 1.5,
    color: colors.text.primary,
    fontStyle: 'italic',
  },
  
  // Body text
  body: {
    fontFamily: fonts.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.text.primary,
  },
  bodySmall: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.secondary,
  },
  
  // Labels and buttons
  label: {
    fontFamily: fonts.body,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: colors.text.secondary,
  },
  button: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 3,
    textTransform: 'uppercase',
    color: colors.text.primary,
  },
  
  // Special
  quote: {
    fontFamily: fonts.accent,
    fontSize: 18,
    fontStyle: 'italic',
    lineHeight: 28,
    color: colors.text.primary,
  },
  caption: {
    fontFamily: fonts.body,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.text.muted,
  },
});

export default typography;

