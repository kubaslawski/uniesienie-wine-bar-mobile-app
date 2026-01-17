import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Platform,
  Dimensions,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Svg, { Rect, Circle, Path, G, Text as SvgText, Defs, RadialGradient, Stop } from 'react-native-svg';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';
import { GlassButton } from '../components/GlassButton';

const { width } = Dimensions.get('window');
const FLOOR_PLAN_SIZE = width - spacing.lg * 2;

interface Table {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  seats: number;
  type: 'round' | 'square' | 'rectangle' | 'bar';
  zone: 'window' | 'center' | 'private' | 'bar';
  available: boolean;
  name: string;
}

const TABLES: Table[] = [
  // Window zone (left side)
  { id: 'W1', x: 15, y: 25, width: 12, height: 12, seats: 2, type: 'round', zone: 'window', available: true, name: 'Przy oknie 1' },
  { id: 'W2', x: 15, y: 45, width: 12, height: 12, seats: 2, type: 'round', zone: 'window', available: false, name: 'Przy oknie 2' },
  { id: 'W3', x: 15, y: 65, width: 12, height: 12, seats: 2, type: 'round', zone: 'window', available: true, name: 'Przy oknie 3' },
  
  // Center zone
  { id: 'C1', x: 38, y: 25, width: 18, height: 12, seats: 4, type: 'rectangle', zone: 'center', available: true, name: 'Centralny 1' },
  { id: 'C2', x: 38, y: 45, width: 18, height: 12, seats: 4, type: 'rectangle', zone: 'center', available: true, name: 'Centralny 2' },
  { id: 'C3', x: 38, y: 65, width: 18, height: 12, seats: 4, type: 'rectangle', zone: 'center', available: false, name: 'Centralny 3' },
  { id: 'C4', x: 38, y: 85, width: 18, height: 12, seats: 6, type: 'rectangle', zone: 'center', available: true, name: 'Centralny 4' },
  
  // Private zone (right side)
  { id: 'P1', x: 70, y: 25, width: 20, height: 16, seats: 6, type: 'rectangle', zone: 'private', available: true, name: 'Prywatny 1' },
  { id: 'P2', x: 70, y: 50, width: 20, height: 16, seats: 8, type: 'rectangle', zone: 'private', available: true, name: 'Prywatny 2' },
  
  // Bar zone (top)
  { id: 'B1', x: 65, y: 78, width: 8, height: 8, seats: 1, type: 'round', zone: 'bar', available: true, name: 'Bar 1' },
  { id: 'B2', x: 75, y: 78, width: 8, height: 8, seats: 1, type: 'round', zone: 'bar', available: true, name: 'Bar 2' },
  { id: 'B3', x: 85, y: 78, width: 8, height: 8, seats: 1, type: 'round', zone: 'bar', available: false, name: 'Bar 3' },
];

const ZONES = {
  window: { label: 'Przy oknie', color: '#4A90D9', description: 'Widok na ulicę' },
  center: { label: 'Sala główna', color: colors.secondary.gold, description: 'Centrum lokalu' },
  private: { label: 'Strefa prywatna', color: '#9B6B9E', description: 'Dla większych grup' },
  bar: { label: 'Przy barze', color: '#D9734A', description: 'Atmosfera baru' },
};

const generateDates = (): Date[] => {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    dates.push(date);
  }
  return dates;
};

const TIME_SLOTS = ['16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00', '23:00'];

export const TableReservationScreen: React.FC<{ navigation?: any }> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState<'date' | 'table' | 'confirm'>('date');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  
  const dates = generateDates();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const formatDate = (date: Date) => {
    const days = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
    };
  };

  const handleSelectTable = (table: Table) => {
    if (!table.available) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }
    if (table.seats < guests) {
      Alert.alert(
        'Za mały stolik',
        `Ten stolik ma ${table.seats} miejsc. Wybierz stolik z minimum ${guests} miejscami.`
      );
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedTable(table);
  };

  const handleProceedToTable = () => {
    if (!selectedTime) {
      Alert.alert('Wybierz godzinę', 'Proszę wybrać godzinę rezerwacji.');
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep('table');
  };

  const handleConfirm = () => {
    if (!selectedTable) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setStep('confirm');
  };

  const renderTable = (table: Table) => {
    const isSelected = selectedTable?.id === table.id;
    const zoneColor = ZONES[table.zone].color;
    const fillColor = !table.available 
      ? 'rgba(100, 100, 100, 0.3)'
      : isSelected 
        ? zoneColor 
        : 'rgba(245, 240, 232, 0.15)';
    const strokeColor = !table.available
      ? 'rgba(100, 100, 100, 0.5)'
      : isSelected
        ? colors.secondary.cream
        : zoneColor;
    
    const scale = FLOOR_PLAN_SIZE / 100;
    const x = table.x * scale;
    const y = table.y * scale;
    const w = table.width * scale;
    const h = table.height * scale;

    return (
      <G key={table.id}>
        <TouchableOpacity onPress={() => handleSelectTable(table)}>
          {table.type === 'round' ? (
            <Circle
              cx={x + w/2}
              cy={y + h/2}
              r={w/2}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth={isSelected ? 2 : 1}
            />
          ) : (
            <Rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={4}
              fill={fillColor}
              stroke={strokeColor}
              strokeWidth={isSelected ? 2 : 1}
            />
          )}
          <SvgText
            x={x + w/2}
            y={y + h/2 + 4}
            textAnchor="middle"
            fontSize={10}
            fill={!table.available ? 'rgba(150,150,150,0.5)' : colors.text.primary}
            fontWeight={isSelected ? 'bold' : 'normal'}
          >
            {table.seats}
          </SvgText>
        </TouchableOpacity>
      </G>
    );
  };

  if (step === 'confirm') {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="light" />
        <View style={styles.confirmContainer}>
          <Animated.View style={[styles.successContent, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
            <Text style={styles.successIcon}>✓</Text>
            <Text style={styles.successTitle}>STOLIK ZAREZERWOWANY</Text>
            
            <GlassCard style={styles.confirmCard}>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>STOLIK</Text>
                <Text style={styles.confirmValue}>{selectedTable?.name}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>STREFA</Text>
                <Text style={styles.confirmValue}>{ZONES[selectedTable?.zone || 'center'].label}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>DATA</Text>
                <Text style={styles.confirmValue}>{selectedDate.toLocaleDateString('pl-PL')}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>GODZINA</Text>
                <Text style={styles.confirmValue}>{selectedTime}</Text>
              </View>
              <View style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>GOŚCIE</Text>
                <Text style={styles.confirmValue}>{guests} os.</Text>
              </View>
            </GlassCard>

            <GlassButton
              title="Nowa rezerwacja"
              onPress={() => {
                setStep('date');
                setSelectedTable(null);
                setSelectedTime('');
              }}
              variant="outline"
              style={{ marginTop: spacing.xl }}
            />
          </Animated.View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>WYBIERZ STOLIK</Text>
        <Text style={styles.subtitle}>Interaktywny plan sali</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {step === 'date' && (
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Guests Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>LICZBA GOŚCI</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.guestsScroll}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <TouchableOpacity
                    key={num}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setGuests(num);
                    }}
                    style={[styles.guestButton, guests === num && styles.guestButtonActive]}
                  >
                    <Text style={[styles.guestText, guests === num && styles.guestTextActive]}>
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Date Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>WYBIERZ DATĘ</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.dateScroll}
              >
                {dates.map((date, index) => {
                  const formatted = formatDate(date);
                  const isSelected = selectedDate.toDateString() === date.toDateString();
                  
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSelectedDate(date);
                      }}
                      style={[styles.dateCard, isSelected && styles.dateCardActive]}
                    >
                      <Text style={[styles.dateDay, isSelected && styles.dateDayActive]}>
                        {index === 0 ? 'Dziś' : formatted.day}
                      </Text>
                      <Text style={[styles.dateNumber, isSelected && styles.dateNumberActive]}>
                        {formatted.date}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            {/* Time Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>WYBIERZ GODZINĘ</Text>
              <View style={styles.timeGrid}>
                {TIME_SLOTS.map((time) => (
                  <TouchableOpacity
                    key={time}
                    onPress={() => {
                      Haptics.selectionAsync();
                      setSelectedTime(time);
                    }}
                    style={[styles.timeSlot, selectedTime === time && styles.timeSlotActive]}
                  >
                    <Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <GlassButton
              title="Wybierz stolik"
              onPress={handleProceedToTable}
              variant="primary"
              size="large"
              disabled={!selectedTime}
              style={{ marginTop: spacing.lg }}
            />
          </Animated.View>
        )}

        {step === 'table' && (
          <Animated.View style={{ opacity: fadeAnim }}>
            {/* Legend */}
            <View style={styles.legendContainer}>
              {Object.entries(ZONES).map(([key, zone]) => (
                <View key={key} style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: zone.color }]} />
                  <Text style={styles.legendText}>{zone.label}</Text>
                </View>
              ))}
            </View>

            {/* Floor Plan */}
            <View style={styles.floorPlanContainer}>
              <LinearGradient
                colors={['rgba(13, 59, 44, 0.8)', 'rgba(10, 46, 35, 0.95)']}
                style={styles.floorPlanGradient}
              >
                <Svg width={FLOOR_PLAN_SIZE} height={FLOOR_PLAN_SIZE} viewBox={`0 0 ${FLOOR_PLAN_SIZE} ${FLOOR_PLAN_SIZE}`}>
                  {/* Floor pattern */}
                  <Defs>
                    <RadialGradient id="floorGradient" cx="50%" cy="50%" r="50%">
                      <Stop offset="0%" stopColor="rgba(245, 240, 232, 0.05)" />
                      <Stop offset="100%" stopColor="rgba(245, 240, 232, 0)" />
                    </RadialGradient>
                  </Defs>
                  <Circle cx={FLOOR_PLAN_SIZE/2} cy={FLOOR_PLAN_SIZE/2} r={FLOOR_PLAN_SIZE/2} fill="url(#floorGradient)" />
                  
                  {/* Walls outline */}
                  <Rect
                    x={10}
                    y={10}
                    width={FLOOR_PLAN_SIZE - 20}
                    height={FLOOR_PLAN_SIZE - 20}
                    fill="none"
                    stroke={colors.ui.border}
                    strokeWidth={1}
                    rx={8}
                  />
                  
                  {/* Bar counter */}
                  <Rect
                    x={FLOOR_PLAN_SIZE * 0.6}
                    y={FLOOR_PLAN_SIZE * 0.88}
                    width={FLOOR_PLAN_SIZE * 0.35}
                    height={FLOOR_PLAN_SIZE * 0.08}
                    fill="rgba(212, 196, 168, 0.2)"
                    stroke={colors.secondary.gold}
                    strokeWidth={1}
                    rx={4}
                  />
                  <SvgText
                    x={FLOOR_PLAN_SIZE * 0.78}
                    y={FLOOR_PLAN_SIZE * 0.93}
                    textAnchor="middle"
                    fontSize={10}
                    fill={colors.secondary.gold}
                  >
                    BAR
                  </SvgText>
                  
                  {/* Window indication (left) */}
                  <Rect
                    x={5}
                    y={FLOOR_PLAN_SIZE * 0.2}
                    width={4}
                    height={FLOOR_PLAN_SIZE * 0.6}
                    fill="rgba(74, 144, 217, 0.3)"
                    rx={2}
                  />
                  
                  {/* Entrance */}
                  <Path
                    d={`M ${FLOOR_PLAN_SIZE * 0.35} ${FLOOR_PLAN_SIZE - 10} L ${FLOOR_PLAN_SIZE * 0.35} ${FLOOR_PLAN_SIZE - 25} L ${FLOOR_PLAN_SIZE * 0.45} ${FLOOR_PLAN_SIZE - 25} L ${FLOOR_PLAN_SIZE * 0.45} ${FLOOR_PLAN_SIZE - 10}`}
                    fill="none"
                    stroke={colors.ui.border}
                    strokeWidth={1}
                    strokeDasharray="4,4"
                  />
                  <SvgText
                    x={FLOOR_PLAN_SIZE * 0.4}
                    y={FLOOR_PLAN_SIZE - 30}
                    textAnchor="middle"
                    fontSize={8}
                    fill={colors.text.muted}
                  >
                    WEJŚCIE
                  </SvgText>

                  {/* Tables */}
                  {TABLES.map(renderTable)}
                </Svg>
              </LinearGradient>
            </View>

            {/* Availability Legend */}
            <View style={styles.availabilityLegend}>
              <View style={styles.availItem}>
                <View style={[styles.availDot, { backgroundColor: 'rgba(245, 240, 232, 0.15)', borderColor: colors.ui.border }]} />
                <Text style={styles.availText}>Dostępny</Text>
              </View>
              <View style={styles.availItem}>
                <View style={[styles.availDot, { backgroundColor: 'rgba(100, 100, 100, 0.3)', borderColor: 'rgba(100, 100, 100, 0.5)' }]} />
                <Text style={styles.availText}>Zajęty</Text>
              </View>
              <View style={styles.availItem}>
                <View style={[styles.availDot, { backgroundColor: colors.secondary.gold, borderColor: colors.secondary.cream }]} />
                <Text style={styles.availText}>Wybrany</Text>
              </View>
            </View>

            {/* Selected Table Info */}
            {selectedTable && (
              <GlassCard style={styles.selectedCard}>
                <View style={styles.selectedHeader}>
                  <View>
                    <Text style={styles.selectedTitle}>{selectedTable.name}</Text>
                    <Text style={styles.selectedZone}>{ZONES[selectedTable.zone].label}</Text>
                  </View>
                  <View style={[styles.seatsIndicator, { backgroundColor: ZONES[selectedTable.zone].color }]}>
                    <Text style={styles.seatsText}>{selectedTable.seats} miejsc</Text>
                  </View>
                </View>
                <Text style={styles.selectedDesc}>{ZONES[selectedTable.zone].description}</Text>
              </GlassCard>
            )}

            <View style={styles.buttonRow}>
              <GlassButton
                title="Wstecz"
                onPress={() => setStep('date')}
                variant="outline"
                style={{ flex: 1 }}
              />
              <GlassButton
                title="Zarezerwuj"
                onPress={handleConfirm}
                variant="primary"
                disabled={!selectedTable}
                style={{ flex: 1 }}
              />
            </View>
          </Animated.View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  guestsScroll: {
    gap: spacing.sm,
  },
  guestButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestButtonActive: {
    backgroundColor: colors.secondary.cream,
    borderColor: colors.secondary.cream,
  },
  guestText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  guestTextActive: {
    color: colors.primary.dark,
  },
  dateScroll: {
    gap: spacing.sm,
  },
  dateCard: {
    width: 60,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
  },
  dateCardActive: {
    backgroundColor: colors.secondary.cream,
    borderColor: colors.secondary.cream,
  },
  dateDay: {
    ...typography.caption,
    color: colors.text.muted,
  },
  dateDayActive: {
    color: colors.primary.dark,
  },
  dateNumber: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 22,
    color: colors.text.primary,
    marginTop: spacing.xs,
  },
  dateNumberActive: {
    color: colors.primary.dark,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  timeSlot: {
    width: '23%',
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
  },
  timeSlotActive: {
    backgroundColor: colors.secondary.cream,
    borderColor: colors.secondary.cream,
  },
  timeText: {
    ...typography.body,
    color: colors.text.primary,
  },
  timeTextActive: {
    color: colors.primary.dark,
    fontWeight: '600',
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    ...typography.caption,
    color: colors.text.muted,
  },
  floorPlanContainer: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  floorPlanGradient: {
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  availabilityLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginBottom: spacing.lg,
  },
  availItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  availDot: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
  },
  availText: {
    ...typography.caption,
    color: colors.text.muted,
  },
  selectedCard: {
    marginBottom: spacing.lg,
  },
  selectedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  selectedTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 18,
    color: colors.text.primary,
  },
  selectedZone: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginTop: 2,
  },
  seatsIndicator: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  seatsText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary.dark,
  },
  selectedDesc: {
    ...typography.bodySmall,
    color: colors.text.muted,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  confirmContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  successContent: {
    alignItems: 'center',
    width: '100%',
  },
  successIcon: {
    fontSize: 80,
    color: colors.secondary.gold,
    marginBottom: spacing.lg,
  },
  successTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    letterSpacing: 4,
    color: colors.secondary.cream,
    marginBottom: spacing.xl,
  },
  confirmCard: {
    width: '100%',
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  confirmLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  confirmValue: {
    ...typography.body,
    color: colors.text.primary,
  },
});

export default TableReservationScreen;

