import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';

const { width } = Dimensions.get('window');

interface Tasting {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  duration: string;
  price: number;
  spotsLeft: number;
  maxSpots: number;
  image: string;
  wines: string[];
  sommelier: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
}

const TASTINGS: Tasting[] = [
  {
    id: '1',
    title: 'Włoskie Klasyki',
    subtitle: 'Podróż przez Toskanie i Piemont',
    date: '25 Stycznia 2026',
    time: '19:00',
    duration: '2.5h',
    price: 289,
    spotsLeft: 4,
    maxSpots: 12,
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800',
    wines: ['Chianti Classico Riserva', 'Brunello di Montalcino', 'Barolo', 'Barbaresco', 'Amarone'],
    sommelier: 'Marco Benedetti',
    description: 'Odkryj bogactwo włoskich win podczas wieczoru pełnego aromatów i historii.',
    level: 'intermediate',
  },
  {
    id: '2',
    title: 'Francuskie Terroir',
    subtitle: 'Burgundia vs Bordeaux',
    date: '1 Lutego 2026',
    time: '18:30',
    duration: '3h',
    price: 349,
    spotsLeft: 2,
    maxSpots: 10,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    wines: ['Chablis Grand Cru', 'Gevrey-Chambertin', 'Pauillac', 'Saint-Émilion', 'Sauternes'],
    sommelier: 'Pierre Dubois',
    description: 'Porównanie dwóch najsłynniejszych regionów winiarskich Francji.',
    level: 'advanced',
  },
  {
    id: '3',
    title: 'Wprowadzenie do Wina',
    subtitle: 'Podstawy degustacji dla początkujących',
    date: '8 Lutego 2026',
    time: '17:00',
    duration: '2h',
    price: 189,
    spotsLeft: 8,
    maxSpots: 15,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
    wines: ['Sauvignon Blanc', 'Chardonnay', 'Pinot Noir', 'Cabernet Sauvignon'],
    sommelier: 'Anna Kowalska',
    description: 'Idealny start dla osób rozpoczynających przygodę z winem.',
    level: 'beginner',
  },
  {
    id: '4',
    title: 'Wina Musujące',
    subtitle: 'Od Prosecco po Champagne',
    date: '14 Lutego 2026',
    time: '20:00',
    duration: '2h',
    price: 329,
    spotsLeft: 6,
    maxSpots: 12,
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=800',
    wines: ['Prosecco Superiore', 'Crémant de Loire', 'Cava Reserva', 'Champagne Brut', 'Champagne Rosé'],
    sommelier: 'Pierre Dubois',
    description: 'Walentynkowy wieczór z bąbelkami - idealny na romantyczną randkę.',
    level: 'intermediate',
  },
  {
    id: '5',
    title: 'Nowy Świat',
    subtitle: 'Argentyna, Chile, Australia',
    date: '22 Lutego 2026',
    time: '19:00',
    duration: '2.5h',
    price: 249,
    spotsLeft: 10,
    maxSpots: 12,
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800',
    wines: ['Malbec Mendoza', 'Carménère Chile', 'Shiraz Barossa', 'Sauvignon Blanc Marlborough'],
    sommelier: 'Marco Benedetti',
    description: 'Poznaj wina z najbardziej dynamicznych regionów winiarskich świata.',
    level: 'beginner',
  },
];

const getLevelColor = (level: Tasting['level']) => {
  switch (level) {
    case 'beginner': return '#4A7C59';
    case 'intermediate': return colors.secondary.gold;
    case 'advanced': return '#8B5A5A';
  }
};

const getLevelLabel = (level: Tasting['level']) => {
  switch (level) {
    case 'beginner': return 'POCZĄTKUJĄCY';
    case 'intermediate': return 'ŚREDNIOZAAWANSOWANY';
    case 'advanced': return 'ZAAWANSOWANY';
  }
};

export const TastingsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [selectedTasting, setSelectedTasting] = useState<Tasting | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(100)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleSelectTasting = (tasting: Tasting) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedTasting(tasting);
  };

  const handleBookTasting = (tasting: Tasting) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // Mock booking - in real app would navigate to booking flow
    console.log('Booking tasting:', tasting.id);
    setSelectedTasting(null);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.title}>DEGUSTACJE</Text>
        <Text style={styles.subtitle}>Odkryj świat wina z naszymi ekspertami</Text>
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Tasting */}
        <Animated.View
          style={[
            styles.featuredSection,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handleSelectTasting(TASTINGS[0])}
          >
            <View style={styles.featuredCard}>
              <Image
                source={{ uri: TASTINGS[0].image }}
                style={styles.featuredImage}
              />
              <LinearGradient
                colors={['transparent', 'rgba(10, 46, 35, 0.8)', 'rgba(10, 46, 35, 0.95)']}
                style={styles.featuredGradient}
              >
                <View style={styles.featuredBadge}>
                  <Text style={styles.featuredBadgeText}>POLECANE</Text>
                </View>
                <Text style={styles.featuredTitle}>{TASTINGS[0].title}</Text>
                <Text style={styles.featuredSubtitle}>{TASTINGS[0].subtitle}</Text>
                <View style={styles.featuredMeta}>
                  <Text style={styles.featuredDate}>{TASTINGS[0].date} • {TASTINGS[0].time}</Text>
                  <Text style={styles.featuredPrice}>{TASTINGS[0].price} PLN</Text>
                </View>
              </LinearGradient>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Upcoming Tastings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NADCHODZĄCE</Text>
          
          {TASTINGS.slice(1).map((tasting, index) => (
            <Animated.View
              key={tasting.id}
              style={{
                opacity: fadeAnim,
                transform: [{
                  translateY: slideAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: [0, 50 + index * 20],
                  }),
                }],
              }}
            >
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleSelectTasting(tasting)}
              >
                <GlassCard style={styles.tastingCard}>
                  <Image source={{ uri: tasting.image }} style={styles.tastingImage} />
                  <View style={styles.tastingContent}>
                    <View style={styles.tastingHeader}>
                      <View
                        style={[
                          styles.levelBadge,
                          { backgroundColor: getLevelColor(tasting.level) + '30' },
                        ]}
                      >
                        <Text
                          style={[
                            styles.levelText,
                            { color: getLevelColor(tasting.level) },
                          ]}
                        >
                          {getLevelLabel(tasting.level)}
                        </Text>
                      </View>
                      <Text style={styles.spotsText}>
                        {tasting.spotsLeft}/{tasting.maxSpots} miejsc
                      </Text>
                    </View>
                    <Text style={styles.tastingTitle}>{tasting.title}</Text>
                    <Text style={styles.tastingSubtitle}>{tasting.subtitle}</Text>
                    <View style={styles.tastingMeta}>
                      <Text style={styles.tastingDate}>
                        {tasting.date} • {tasting.time}
                      </Text>
                      <Text style={styles.tastingPrice}>{tasting.price} PLN</Text>
                    </View>
                  </View>
                </GlassCard>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Info Section */}
        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoTitle}>JAK TO DZIAŁA?</Text>
          <View style={styles.infoStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Wybierz degustację</Text>
              <Text style={styles.stepDesc}>Przeglądaj nadchodzące wydarzenia</Text>
            </View>
          </View>
          <View style={styles.infoStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Zarezerwuj miejsce</Text>
              <Text style={styles.stepDesc}>Płatność online lub na miejscu</Text>
            </View>
          </View>
          <View style={styles.infoStep}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>Degustuj z ekspertami</Text>
              <Text style={styles.stepDesc}>Poznaj tajniki wina</Text>
            </View>
          </View>
        </GlassCard>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Tasting Detail Modal */}
      {selectedTasting && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setSelectedTasting(null)}
          />
          <Animated.View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image
                source={{ uri: selectedTasting.image }}
                style={styles.modalImage}
              />
              <LinearGradient
                colors={['transparent', colors.primary.dark]}
                style={styles.modalImageGradient}
              />
              
              <View style={styles.modalBody}>
                <View
                  style={[
                    styles.levelBadge,
                    { backgroundColor: getLevelColor(selectedTasting.level) + '30' },
                  ]}
                >
                  <Text
                    style={[
                      styles.levelText,
                      { color: getLevelColor(selectedTasting.level) },
                    ]}
                  >
                    {getLevelLabel(selectedTasting.level)}
                  </Text>
                </View>

                <Text style={styles.modalTitle}>{selectedTasting.title}</Text>
                <Text style={styles.modalSubtitle}>{selectedTasting.subtitle}</Text>
                
                <Text style={styles.modalDescription}>{selectedTasting.description}</Text>

                <View style={styles.modalDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>DATA</Text>
                    <Text style={styles.detailValue}>{selectedTasting.date}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>GODZINA</Text>
                    <Text style={styles.detailValue}>{selectedTasting.time}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>CZAS TRWANIA</Text>
                    <Text style={styles.detailValue}>{selectedTasting.duration}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>SOMMELIER</Text>
                    <Text style={styles.detailValue}>{selectedTasting.sommelier}</Text>
                  </View>
                </View>

                <Text style={styles.winesTitle}>DEGUSTOWANE WINA</Text>
                <View style={styles.winesList}>
                  {selectedTasting.wines.map((wine, i) => (
                    <View key={i} style={styles.wineItem}>
                      <Text style={styles.wineNumber}>{i + 1}</Text>
                      <Text style={styles.wineName}>{wine}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.modalFooter}>
                  <View style={styles.priceContainer}>
                    <Text style={styles.priceLabel}>CENA</Text>
                    <Text style={styles.priceValue}>{selectedTasting.price} PLN</Text>
                    <Text style={styles.priceNote}>za osobę</Text>
                  </View>
                  <View style={styles.bookContainer}>
                    <Text style={styles.spotsLeftText}>
                      Pozostało {selectedTasting.spotsLeft} miejsc
                    </Text>
                    <GlassButton
                      title="Zarezerwuj"
                      onPress={() => handleBookTasting(selectedTasting)}
                      variant="primary"
                      size="large"
                    />
                  </View>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedTasting(null)}
            >
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.dark,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  title: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 36,
    fontWeight: '300',
    letterSpacing: 8,
    color: colors.secondary.cream,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  featuredSection: {
    marginBottom: spacing.xl,
  },
  featuredCard: {
    height: 280,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredGradient: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: spacing.lg,
  },
  featuredBadge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    backgroundColor: colors.secondary.gold,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  featuredBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: colors.primary.dark,
  },
  featuredTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
    marginBottom: spacing.xs,
  },
  featuredSubtitle: {
    ...typography.body,
    color: colors.text.muted,
  },
  featuredMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  featuredDate: {
    ...typography.caption,
    color: colors.secondary.gold,
  },
  featuredPrice: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 20,
    fontWeight: '600',
    color: colors.secondary.cream,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  tastingCard: {
    flexDirection: 'row',
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  tastingImage: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
  },
  tastingContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  tastingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  levelText: {
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  spotsText: {
    ...typography.caption,
    color: colors.text.muted,
  },
  tastingTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 16,
    color: colors.text.primary,
  },
  tastingSubtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  tastingMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  tastingDate: {
    ...typography.caption,
    color: colors.secondary.gold,
  },
  tastingPrice: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  infoCard: {
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  infoTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.lg,
  },
  infoStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background.glass,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: {
    ...typography.body,
    color: colors.secondary.gold,
    fontWeight: '600',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    ...typography.body,
    color: colors.text.primary,
  },
  stepDesc: {
    ...typography.caption,
    color: colors.text.muted,
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalContent: {
    backgroundColor: colors.primary.dark,
    borderTopLeftRadius: borderRadius.xxl,
    borderTopRightRadius: borderRadius.xxl,
    maxHeight: '90%',
  },
  modalImage: {
    width: '100%',
    height: 200,
  },
  modalImageGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  modalBody: {
    padding: spacing.lg,
  },
  modalTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
    marginTop: spacing.md,
  },
  modalSubtitle: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  modalDescription: {
    ...typography.body,
    color: colors.text.primary,
    lineHeight: 24,
    marginTop: spacing.lg,
  },
  modalDetails: {
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  detailValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  winesTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  winesList: {
    gap: spacing.sm,
  },
  wineItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wineNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.background.glass,
    textAlign: 'center',
    lineHeight: 24,
    color: colors.secondary.gold,
    fontSize: 12,
    marginRight: spacing.sm,
  },
  wineName: {
    ...typography.body,
    color: colors.text.primary,
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xxl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  priceContainer: {},
  priceLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  priceValue: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
  },
  priceNote: {
    ...typography.caption,
    color: colors.text.muted,
  },
  bookContainer: {
    alignItems: 'flex-end',
  },
  spotsLeftText: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginBottom: spacing.sm,
  },
  closeButton: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.glass,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  closeText: {
    color: colors.text.primary,
    fontSize: 18,
  },
});

export default TastingsScreen;

