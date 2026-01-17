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
  Share,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';

const { width } = Dimensions.get('window');

interface Event {
  id: string;
  title: string;
  type: 'live_music' | 'private' | 'special' | 'workshop' | 'seasonal';
  date: string;
  time: string;
  image: string;
  description: string;
  featured?: boolean;
  price?: number;
  freeEntry?: boolean;
  artist?: string;
  capacity?: number;
}

const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Jazz & Wine Evening',
    type: 'live_music',
    date: '24 Stycznia 2026',
    time: '20:00',
    image: 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800',
    description: 'Wieczór z jazzem na żywo w wykonaniu Krakow Jazz Quartet. Muzyka, wino i niepowtarzalna atmosfera.',
    featured: true,
    freeEntry: true,
    artist: 'Krakow Jazz Quartet',
  },
  {
    id: '2',
    title: 'Walentynkowa Kolacja',
    type: 'special',
    date: '14 Lutego 2026',
    time: '19:00',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    description: 'Romantyczny wieczór z 5-daniowym menu degustacyjnym i dobranymi winami. Idealny prezent dla ukochanej osoby.',
    price: 450,
    capacity: 20,
  },
  {
    id: '3',
    title: 'Flamenco Night',
    type: 'live_music',
    date: '31 Stycznia 2026',
    time: '21:00',
    image: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=800',
    description: 'Gorąca noc z tańcem flamenco i hiszpańskimi winami. Autentyczne tapas i temperament Andaluzji.',
    freeEntry: true,
    artist: 'Grupo Flamenco Sevilla',
  },
  {
    id: '4',
    title: 'Wine & Cheese Pairing',
    type: 'workshop',
    date: '8 Lutego 2026',
    time: '18:00',
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=800',
    description: 'Warsztaty łączenia win z serami prowadzone przez certyfikowanego sommeliera. 5 win + 5 serów.',
    price: 189,
    capacity: 16,
  },
  {
    id: '5',
    title: 'Wieczór Autorski: Poetry & Wine',
    type: 'special',
    date: '15 Lutego 2026',
    time: '19:30',
    image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800',
    description: 'Spotkanie z poetami przy lampce wina. Wieczór pełen słów i aromatów.',
    freeEntry: true,
  },
  {
    id: '6',
    title: 'Wieczór Włoski',
    type: 'seasonal',
    date: '22 Lutego 2026',
    time: '19:00',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800',
    description: 'La Dolce Vita w Uniesienie! Włoskie wina, autentyczne antipasti i muzyka z Neapolu.',
    price: 159,
  },
  {
    id: '7',
    title: 'DJ Set: Deep House',
    type: 'live_music',
    date: '28 Lutego 2026',
    time: '22:00',
    image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800',
    description: 'Weekendowa impreza z najlepszym deep house. Wstęp wolny do 23:00.',
    freeEntry: true,
    artist: 'DJ Marcin Nowak',
  },
];

const EVENT_TYPES = [
  { key: 'all', label: 'Wszystkie' },
  { key: 'live_music', label: 'Muzyka' },
  { key: 'special', label: 'Specjalne' },
  { key: 'workshop', label: 'Warsztaty' },
  { key: 'seasonal', label: 'Sezonowe' },
] as const;

const getTypeIcon = (type: Event['type']) => {
  switch (type) {
    case 'live_music': return '🎵';
    case 'private': return '🔒';
    case 'special': return '✨';
    case 'workshop': return '📚';
    case 'seasonal': return '🍂';
  }
};

const getTypeLabel = (type: Event['type']) => {
  switch (type) {
    case 'live_music': return 'MUZYKA NA ŻYWO';
    case 'private': return 'WYDARZENIE PRYWATNE';
    case 'special': return 'WYDARZENIE SPECJALNE';
    case 'workshop': return 'WARSZTATY';
    case 'seasonal': return 'SEZONOWE';
  }
};

export const EventsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  const filteredEvents = selectedType === 'all'
    ? EVENTS
    : EVENTS.filter(e => e.type === selectedType);

  const featuredEvent = EVENTS.find(e => e.featured);

  const handleShare = async (event: Event) => {
    try {
      await Share.share({
        message: `${event.title} - ${event.date} o ${event.time} w Uniesienie Wine Bar! 🍷`,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleSelectEvent = (event: Event) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedEvent(event);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>WYDARZENIA</Text>
        <Text style={styles.subtitle}>Co słychać w Uniesienie</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {EVENT_TYPES.map((type) => (
            <TouchableOpacity
              key={type.key}
              onPress={() => {
                Haptics.selectionAsync();
                setSelectedType(type.key);
              }}
              style={[
                styles.filterButton,
                selectedType === type.key && styles.filterButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedType === type.key && styles.filterTextActive,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <Animated.ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Featured Event */}
        {featuredEvent && selectedType === 'all' && (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => handleSelectEvent(featuredEvent)}
          >
            <View style={styles.featuredCard}>
              <Image
                source={{ uri: featuredEvent.image }}
                style={styles.featuredImage}
              />
              <LinearGradient
                colors={['transparent', 'rgba(10, 46, 35, 0.7)', 'rgba(10, 46, 35, 0.95)']}
                style={styles.featuredGradient}
              >
                <View style={styles.featuredBadges}>
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeIcon}>{getTypeIcon(featuredEvent.type)}</Text>
                    <Text style={styles.typeText}>{getTypeLabel(featuredEvent.type)}</Text>
                  </View>
                  {featuredEvent.freeEntry && (
                    <View style={styles.freeBadge}>
                      <Text style={styles.freeBadgeText}>WSTĘP WOLNY</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.featuredTitle}>{featuredEvent.title}</Text>
                {featuredEvent.artist && (
                  <Text style={styles.featuredArtist}>{featuredEvent.artist}</Text>
                )}
                <View style={styles.featuredMeta}>
                  <Text style={styles.featuredDate}>
                    📅 {featuredEvent.date} • {featuredEvent.time}
                  </Text>
                </View>
              </LinearGradient>
            </View>
          </TouchableOpacity>
        )}

        {/* Events Calendar View */}
        <View style={styles.calendarHeader}>
          <Text style={styles.calendarTitle}>KALENDARZ</Text>
          <Text style={styles.calendarMonth}>Styczeń - Luty 2026</Text>
        </View>

        {/* Timeline View */}
        <View style={styles.timeline}>
          {filteredEvents.map((event, index) => (
            <TouchableOpacity
              key={event.id}
              activeOpacity={0.8}
              onPress={() => handleSelectEvent(event)}
            >
              <View style={styles.timelineItem}>
                {/* Date Column */}
                <View style={styles.dateColumn}>
                  <Text style={styles.dateDay}>
                    {event.date.split(' ')[0]}
                  </Text>
                  <Text style={styles.dateMonth}>
                    {event.date.split(' ')[1].slice(0, 3)}
                  </Text>
                </View>

                {/* Line */}
                <View style={styles.timelineLine}>
                  <View style={styles.timelineDot} />
                  {index < filteredEvents.length - 1 && (
                    <View style={styles.timelineConnector} />
                  )}
                </View>

                {/* Event Card */}
                <GlassCard style={styles.eventCard}>
                  <Image source={{ uri: event.image }} style={styles.eventImage} />
                  <View style={styles.eventContent}>
                    <View style={styles.eventHeader}>
                      <View style={styles.eventTypeBadge}>
                        <Text style={styles.eventTypeIcon}>{getTypeIcon(event.type)}</Text>
                      </View>
                      <Text style={styles.eventTime}>{event.time}</Text>
                    </View>
                    <Text style={styles.eventTitle} numberOfLines={1}>
                      {event.title}
                    </Text>
                    {event.artist && (
                      <Text style={styles.eventArtist}>{event.artist}</Text>
                    )}
                    <View style={styles.eventFooter}>
                      {event.freeEntry ? (
                        <Text style={styles.freeText}>Wstęp wolny</Text>
                      ) : event.price ? (
                        <Text style={styles.priceText}>{event.price} PLN</Text>
                      ) : null}
                    </View>
                  </View>
                </GlassCard>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Private Events CTA */}
        <GlassCard style={styles.privateCard}>
          <View style={styles.privateContent}>
            <Text style={styles.privateIcon}>🎉</Text>
            <Text style={styles.privateTitle}>ZORGANIZUJ SWOJE WYDARZENIE</Text>
            <Text style={styles.privateDesc}>
              Urodziny, imprezy firmowe, wieczory kawalerskie - dostosujemy przestrzeń do Twoich potrzeb.
            </Text>
            <GlassButton
              title="Zapytaj o ofertę"
              onPress={() => {}}
              variant="outline"
              size="medium"
            />
          </View>
        </GlassCard>

        <View style={{ height: 120 }} />
      </Animated.ScrollView>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setSelectedEvent(null)}
          />
          <Animated.View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image
                source={{ uri: selectedEvent.image }}
                style={styles.modalImage}
              />
              <LinearGradient
                colors={['transparent', colors.primary.dark]}
                style={styles.modalImageGradient}
              />
              
              <View style={styles.modalBody}>
                <View style={styles.modalBadges}>
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeIcon}>{getTypeIcon(selectedEvent.type)}</Text>
                    <Text style={styles.typeText}>{getTypeLabel(selectedEvent.type)}</Text>
                  </View>
                  {selectedEvent.freeEntry && (
                    <View style={styles.freeBadge}>
                      <Text style={styles.freeBadgeText}>WSTĘP WOLNY</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.modalTitle}>{selectedEvent.title}</Text>
                {selectedEvent.artist && (
                  <Text style={styles.modalArtist}>{selectedEvent.artist}</Text>
                )}

                <View style={styles.modalMeta}>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaIcon}>📅</Text>
                    <Text style={styles.metaText}>{selectedEvent.date}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaIcon}>🕐</Text>
                    <Text style={styles.metaText}>{selectedEvent.time}</Text>
                  </View>
                  {selectedEvent.capacity && (
                    <View style={styles.metaItem}>
                      <Text style={styles.metaIcon}>👥</Text>
                      <Text style={styles.metaText}>Max {selectedEvent.capacity} osób</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.modalDescription}>{selectedEvent.description}</Text>

                <View style={styles.modalActions}>
                  {selectedEvent.price ? (
                    <View style={styles.priceContainer}>
                      <Text style={styles.priceLabel}>CENA</Text>
                      <Text style={styles.priceValue}>{selectedEvent.price} PLN</Text>
                    </View>
                  ) : (
                    <View style={styles.priceContainer}>
                      <Text style={styles.priceLabel}>WSTĘP</Text>
                      <Text style={styles.priceValue}>Wolny</Text>
                    </View>
                  )}
                  <View style={styles.buttonsRow}>
                    <TouchableOpacity
                      style={styles.shareButton}
                      onPress={() => handleShare(selectedEvent)}
                    >
                      <Text style={styles.shareText}>📤</Text>
                    </TouchableOpacity>
                    <GlassButton
                      title={selectedEvent.price ? 'Zarezerwuj' : 'Zapisz się'}
                      onPress={() => setSelectedEvent(null)}
                      variant="primary"
                    />
                  </View>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedEvent(null)}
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
  filterContainer: {
    marginBottom: spacing.md,
  },
  filterScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  filterButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  filterButtonActive: {
    backgroundColor: colors.secondary.cream,
    borderColor: colors.secondary.cream,
  },
  filterText: {
    ...typography.caption,
    color: colors.text.muted,
  },
  filterTextActive: {
    color: colors.primary.dark,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  featuredCard: {
    height: 260,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.xl,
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
  featuredBadges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 240, 232, 0.15)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    gap: 4,
  },
  typeIcon: {
    fontSize: 12,
  },
  typeText: {
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.text.primary,
  },
  freeBadge: {
    backgroundColor: '#4A7C59',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  freeBadgeText: {
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: colors.secondary.cream,
  },
  featuredTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 26,
    color: colors.secondary.cream,
  },
  featuredArtist: {
    ...typography.body,
    color: colors.secondary.gold,
    marginTop: spacing.xs,
  },
  featuredMeta: {
    marginTop: spacing.md,
  },
  featuredDate: {
    ...typography.bodySmall,
    color: colors.text.muted,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  calendarTitle: {
    ...typography.label,
    color: colors.secondary.gold,
  },
  calendarMonth: {
    ...typography.caption,
    color: colors.text.muted,
  },
  timeline: {
    marginBottom: spacing.xl,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  dateColumn: {
    width: 45,
    alignItems: 'center',
  },
  dateDay: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 24,
    color: colors.secondary.cream,
  },
  dateMonth: {
    ...typography.caption,
    color: colors.text.muted,
    textTransform: 'uppercase',
  },
  timelineLine: {
    width: 30,
    alignItems: 'center',
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.secondary.gold,
    marginTop: 6,
  },
  timelineConnector: {
    width: 2,
    flex: 1,
    backgroundColor: colors.ui.border,
    marginTop: spacing.xs,
  },
  eventCard: {
    flex: 1,
    flexDirection: 'row',
    padding: spacing.sm,
  },
  eventImage: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
  },
  eventContent: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventTypeBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.background.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventTypeIcon: {
    fontSize: 12,
  },
  eventTime: {
    ...typography.caption,
    color: colors.secondary.gold,
  },
  eventTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 15,
    color: colors.text.primary,
    marginTop: spacing.xs,
  },
  eventArtist: {
    ...typography.caption,
    color: colors.text.muted,
  },
  eventFooter: {
    marginTop: spacing.xs,
  },
  freeText: {
    ...typography.caption,
    color: '#4A7C59',
    fontWeight: '600',
  },
  priceText: {
    ...typography.caption,
    color: colors.secondary.gold,
    fontWeight: '600',
  },
  privateCard: {
    marginBottom: spacing.xl,
  },
  privateContent: {
    alignItems: 'center',
    padding: spacing.lg,
  },
  privateIcon: {
    fontSize: 40,
    marginBottom: spacing.md,
  },
  privateTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  privateDesc: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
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
    maxHeight: '85%',
  },
  modalImage: {
    width: '100%',
    height: 220,
  },
  modalImageGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  modalBody: {
    padding: spacing.lg,
  },
  modalBadges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
  },
  modalArtist: {
    ...typography.body,
    color: colors.secondary.gold,
    marginTop: spacing.xs,
  },
  modalMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaIcon: {
    fontSize: 14,
  },
  metaText: {
    ...typography.body,
    color: colors.text.primary,
  },
  modalDescription: {
    ...typography.body,
    color: colors.text.muted,
    lineHeight: 24,
    marginTop: spacing.lg,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xl,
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
    fontSize: 24,
    color: colors.secondary.cream,
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  shareButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background.glass,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  shareText: {
    fontSize: 20,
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

export default EventsScreen;

