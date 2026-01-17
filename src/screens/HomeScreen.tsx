import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Video, ResizeMode, AVPlaybackStatus } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';
import { UniesienieLogo } from '../components/WineGlassIcon';

const { width, height } = Dimensions.get('window');

// Wine video placeholder - using a beautiful wine-related video URL
const WINE_VIDEO_URL = 'https://assets.mixkit.co/videos/preview/mixkit-pouring-red-wine-in-a-glass-on-black-background-4588-large.mp4';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const videoRef = useRef<Video>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleVideoLoad = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      setVideoLoaded(true);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Video Background */}
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          source={{ uri: WINE_VIDEO_URL }}
          style={styles.video}
          resizeMode={ResizeMode.COVER}
          shouldPlay
          isLooping
          isMuted
          onPlaybackStatusUpdate={handleVideoLoad}
        />
        
        {/* Gradient Overlay */}
        <LinearGradient
          colors={[
            'rgba(10, 46, 35, 0.85)',
            'rgba(10, 46, 35, 0.6)',
            'rgba(10, 46, 35, 0.85)',
          ]}
          locations={[0, 0.5, 1]}
          style={styles.overlay}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <Animated.View
          style={[
            styles.heroSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <UniesienieLogo size={100} color={colors.secondary.cream} />
          
          <Text style={styles.brandName}>UNIESIENIE</Text>
          <Text style={styles.tagline}>WINE · TAPAS · MORE</Text>
          
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>✦</Text>
            <View style={styles.dividerLine} />
          </View>
          
          <Text style={styles.heroQuote}>
            "Gdzie każdy kieliszek opowiada historię"
          </Text>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View
          style={[
            styles.actionsSection,
            { opacity: fadeAnim },
          ]}
        >
          <GlassButton
            title="Zarezerwuj Stolik"
            onPress={() => navigation.navigate('TableReservation')}
            variant="primary"
            size="large"
          />
          
          <View style={styles.actionRow}>
            <GlassButton
              title="Karta Win"
              onPress={() => navigation.navigate('WineList')}
              variant="outline"
              size="medium"
              style={styles.halfButton}
            />
            <GlassButton
              title="Degustacje"
              onPress={() => navigation.navigate('Tastings')}
              variant="outline"
              size="medium"
              style={styles.halfButton}
            />
          </View>
          
          <View style={styles.actionRow}>
            <GlassButton
              title="Eventy"
              onPress={() => navigation.navigate('Events')}
              variant="outline"
              size="medium"
              style={styles.halfButton}
            />
            <GlassButton
              title="Galeria"
              onPress={() => navigation.navigate('Gallery')}
              variant="outline"
              size="medium"
              style={styles.halfButton}
            />
          </View>
        </Animated.View>

        {/* Featured Section */}
        <View style={styles.featuredSection}>
          <Text style={styles.sectionTitle}>POLECANE</Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.featuredScroll}
          >
            {FEATURED_WINES.map((wine, index) => (
              <GlassCard key={wine.id} style={styles.featuredCard}>
                <Image
                  source={{ uri: wine.image }}
                  style={styles.featuredImage}
                />
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredName}>{wine.name}</Text>
                  <Text style={styles.featuredRegion}>{wine.region}</Text>
                  <Text style={styles.featuredPrice}>{wine.price} PLN</Text>
                </View>
              </GlassCard>
            ))}
          </ScrollView>
        </View>

        {/* Info Cards */}
        <View style={styles.infoSection}>
          <GlassCard style={styles.infoCard}>
            <Text style={styles.infoTitle}>GODZINY OTWARCIA</Text>
            <View style={styles.hoursRow}>
              <Text style={styles.hoursDay}>Pon - Czw</Text>
              <Text style={styles.hoursTime}>16:00 - 23:00</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.hoursDay}>Pt - Sob</Text>
              <Text style={styles.hoursTime}>16:00 - 01:00</Text>
            </View>
            <View style={styles.hoursRow}>
              <Text style={styles.hoursDay}>Niedziela</Text>
              <Text style={styles.hoursTime}>15:00 - 22:00</Text>
            </View>
          </GlassCard>

          <GlassCard style={styles.infoCard}>
            <Text style={styles.infoTitle}>LOKALIZACJA</Text>
            <Text style={styles.addressText}>ul. Winna 15</Text>
            <Text style={styles.addressText}>00-001 Warszawa</Text>
            <TouchableOpacity style={styles.mapButton}>
              <Text style={styles.mapButtonText}>POKAŻ NA MAPIE →</Text>
            </TouchableOpacity>
          </GlassCard>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
};

const FEATURED_WINES = [
  {
    id: '1',
    name: 'Barolo Riserva',
    region: 'Piemont, Włochy',
    price: '320',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400',
  },
  {
    id: '2',
    name: 'Châteauneuf-du-Pape',
    region: 'Rhône, Francja',
    price: '280',
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400',
  },
  {
    id: '3',
    name: 'Amarone della Valpolicella',
    region: 'Veneto, Włochy',
    price: '350',
    image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400',
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.dark,
  },
  videoContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  video: {
    width: width,
    height: height,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    minHeight: height * 0.55,
    justifyContent: 'center',
  },
  brandName: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 48,
    fontWeight: '300',
    letterSpacing: 12,
    color: colors.secondary.cream,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 14,
    letterSpacing: 6,
    color: colors.secondary.gold,
    marginTop: spacing.md,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
    width: '60%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.ui.divider,
  },
  dividerText: {
    color: colors.secondary.gold,
    marginHorizontal: spacing.md,
    fontSize: 12,
  },
  heroQuote: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 18,
    fontStyle: 'italic',
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: spacing.xl,
  },
  actionsSection: {
    gap: spacing.md,
    marginBottom: spacing.xxl,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfButton: {
    flex: 1,
  },
  featuredSection: {
    marginBottom: spacing.xxl,
  },
  sectionTitle: {
    ...typography.label,
    marginBottom: spacing.lg,
    color: colors.secondary.gold,
  },
  featuredScroll: {
    paddingRight: spacing.lg,
    gap: spacing.md,
  },
  featuredCard: {
    width: width * 0.55,
    padding: 0,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: 180,
    backgroundColor: colors.background.glass,
  },
  featuredInfo: {
    padding: spacing.md,
  },
  featuredName: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  featuredRegion: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  featuredPrice: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 18,
    fontWeight: '600',
    color: colors.secondary.gold,
  },
  infoSection: {
    gap: spacing.md,
  },
  infoCard: {
    padding: spacing.lg,
  },
  infoTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  hoursDay: {
    ...typography.body,
    color: colors.text.muted,
  },
  hoursTime: {
    ...typography.body,
    color: colors.text.primary,
  },
  addressText: {
    ...typography.body,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  mapButton: {
    marginTop: spacing.md,
  },
  mapButtonText: {
    ...typography.label,
    color: colors.secondary.gold,
  },
});

export default HomeScreen;

