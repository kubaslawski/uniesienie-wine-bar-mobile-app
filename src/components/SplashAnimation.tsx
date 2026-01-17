import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme';
import { UniesienieLogo } from './WineGlassIcon';

const { width, height } = Dimensions.get('window');

interface SplashAnimationProps {
  onAnimationComplete: () => void;
}

export const SplashAnimation: React.FC<SplashAnimationProps> = ({
  onAnimationComplete,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const textFadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo entrance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Text entrance
      Animated.timing(textFadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start(() => {
        // Wait and then complete
        setTimeout(onAnimationComplete, 1000);
      });
    });
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.primary.dark, colors.primary.main, colors.primary.dark]}
        style={styles.gradient}
      >
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <UniesienieLogo size={140} color={colors.secondary.cream} />
        </Animated.View>

        <Animated.View style={[styles.textContainer, { opacity: textFadeAnim }]}>
          <Text style={styles.brandName}>UNIESIENIE</Text>
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerDot}>✦</Text>
            <View style={styles.dividerLine} />
          </View>
          <Text style={styles.tagline}>WINE · TAPAS · MORE</Text>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    marginBottom: 30,
  },
  textContainer: {
    alignItems: 'center',
  },
  brandName: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 42,
    fontWeight: '300',
    letterSpacing: 12,
    color: colors.secondary.cream,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: 200,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.ui.divider,
  },
  dividerDot: {
    color: colors.secondary.gold,
    marginHorizontal: 12,
    fontSize: 12,
  },
  tagline: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 13,
    letterSpacing: 5,
    color: colors.secondary.gold,
  },
});

export default SplashAnimation;

