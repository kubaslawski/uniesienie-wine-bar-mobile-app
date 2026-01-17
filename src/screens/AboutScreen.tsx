import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Animated,
  Platform,
  Dimensions,
  Image,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { UniesienieLogo } from '../components/WineGlassIcon';

const { width } = Dimensions.get('window');

export const AboutScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleOpenMaps = () => {
    const address = 'ul. Winna 15, Warszawa';
    const url = Platform.select({
      ios: `maps:0,0?q=${encodeURIComponent(address)}`,
      android: `geo:0,0?q=${encodeURIComponent(address)}`,
    });
    if (url) Linking.openURL(url);
  };

  const handleCall = () => {
    Linking.openURL('tel:+48123456789');
  };

  const handleEmail = () => {
    Linking.openURL('mailto:kontakt@uniesienie.pl');
  };

  const handleInstagram = () => {
    Linking.openURL('https://instagram.com/uniesienie');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <UniesienieLogo size={100} color={colors.secondary.cream} />
            <Text style={styles.brandName}>UNIESIENIE</Text>
            <Text style={styles.tagline}>WINE · TAPAS · MORE</Text>
          </View>

          {/* Story Section */}
          <GlassCard style={styles.storyCard}>
            <Text style={styles.storyTitle}>NASZA HISTORIA</Text>
            <Text style={styles.storyText}>
              Uniesienie to miejsce stworzone z pasji do wina i miłości do 
              hiszpańskiej kultury kulinarnej. Od 2019 roku witamy gości 
              pragnących doświadczyć wyjątkowych smaków w eleganckim 
              i kameralnym otoczeniu.
            </Text>
            <Text style={styles.storyText}>
              Nasz sommelier osobiście dobiera każdą butelkę, podróżując 
              po winnicach Europy w poszukiwaniu niezwykłych win, które 
              następnie prezentujemy w naszej karcie.
            </Text>
          </GlassCard>

          {/* Features */}
          <View style={styles.featuresGrid}>
            <View style={styles.featureItem}>
              <Text style={styles.featureNumber}>150+</Text>
              <Text style={styles.featureLabel}>ETYKIET WIN</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureNumber}>5</Text>
              <Text style={styles.featureLabel}>LAT TRADYCJI</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureNumber}>★★★★★</Text>
              <Text style={styles.featureLabel}>OCENA GOŚCI</Text>
            </View>
          </View>

          {/* Contact Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>KONTAKT</Text>
            
            <TouchableOpacity onPress={handleOpenMaps}>
              <GlassCard style={styles.contactCard}>
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>📍</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>ADRES</Text>
                  <Text style={styles.contactValue}>ul. Winna 15</Text>
                  <Text style={styles.contactValue}>00-001 Warszawa</Text>
                </View>
                <Text style={styles.arrowText}>→</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleCall}>
              <GlassCard style={styles.contactCard}>
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>📞</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>TELEFON</Text>
                  <Text style={styles.contactValue}>+48 123 456 789</Text>
                </View>
                <Text style={styles.arrowText}>→</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleEmail}>
              <GlassCard style={styles.contactCard}>
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>✉️</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>EMAIL</Text>
                  <Text style={styles.contactValue}>kontakt@uniesienie.pl</Text>
                </View>
                <Text style={styles.arrowText}>→</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>

          {/* Hours */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>GODZINY OTWARCIA</Text>
            
            <GlassCard style={styles.hoursCard}>
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>Poniedziałek - Czwartek</Text>
                <Text style={styles.hoursTime}>16:00 - 23:00</Text>
              </View>
              <View style={styles.hoursDivider} />
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>Piątek - Sobota</Text>
                <Text style={styles.hoursTime}>16:00 - 01:00</Text>
              </View>
              <View style={styles.hoursDivider} />
              <View style={styles.hoursRow}>
                <Text style={styles.hoursDay}>Niedziela</Text>
                <Text style={styles.hoursTime}>15:00 - 22:00</Text>
              </View>
            </GlassCard>
          </View>

          {/* Social Media */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>SOCIAL MEDIA</Text>
            
            <TouchableOpacity onPress={handleInstagram}>
              <GlassCard style={styles.socialCard}>
                <LinearGradient
                  colors={['#833AB4', '#FD1D1D', '#F77737']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.socialGradient}
                >
                  <Text style={styles.socialIcon}>📷</Text>
                </LinearGradient>
                <View style={styles.socialInfo}>
                  <Text style={styles.socialName}>Instagram</Text>
                  <Text style={styles.socialHandle}>@uniesienie</Text>
                </View>
                <Text style={styles.socialFollowers}>5.2K</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>

          {/* Footer Quote */}
          <View style={styles.quoteSection}>
            <View style={styles.quoteMark}>
              <Text style={styles.quoteMarkText}>"</Text>
            </View>
            <Text style={styles.quote}>
              Wino jest poezją ziemi.
            </Text>
            <Text style={styles.quoteAuthor}>— Mario Soldati</Text>
          </View>

          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.dark,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  brandName: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 36,
    fontWeight: '300',
    letterSpacing: 10,
    color: colors.secondary.cream,
    marginTop: spacing.md,
  },
  tagline: {
    ...typography.caption,
    color: colors.secondary.gold,
    letterSpacing: 4,
    marginTop: spacing.sm,
  },
  storyCard: {
    marginBottom: spacing.xl,
  },
  storyTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  storyText: {
    ...typography.body,
    color: colors.text.primary,
    lineHeight: 26,
    marginBottom: spacing.md,
  },
  featuresGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.xxl,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.ui.divider,
  },
  featureItem: {
    alignItems: 'center',
  },
  featureNumber: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
    marginBottom: spacing.xs,
  },
  featureLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background.glass,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  iconText: {
    fontSize: 20,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    ...typography.caption,
    color: colors.text.muted,
    marginBottom: 2,
  },
  contactValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  arrowText: {
    fontSize: 20,
    color: colors.secondary.gold,
  },
  hoursCard: {
    padding: spacing.lg,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hoursDivider: {
    height: 1,
    backgroundColor: colors.ui.borderLight,
    marginVertical: spacing.md,
  },
  hoursDay: {
    ...typography.body,
    color: colors.text.muted,
  },
  hoursTime: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  socialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  socialGradient: {
    width: 50,
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  socialIcon: {
    fontSize: 24,
  },
  socialInfo: {
    flex: 1,
  },
  socialName: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  socialHandle: {
    ...typography.caption,
    color: colors.text.muted,
  },
  socialFollowers: {
    ...typography.body,
    color: colors.secondary.gold,
    fontWeight: '600',
  },
  quoteSection: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    marginTop: spacing.xl,
  },
  quoteMark: {
    marginBottom: spacing.sm,
  },
  quoteMarkText: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 60,
    color: colors.secondary.gold,
    opacity: 0.5,
    lineHeight: 60,
  },
  quote: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 22,
    fontStyle: 'italic',
    color: colors.text.primary,
    textAlign: 'center',
    lineHeight: 32,
  },
  quoteAuthor: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginTop: spacing.md,
  },
});

export default AboutScreen;

