import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Animated,
  Platform,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassButton } from '../components/GlassButton';
import { GlassCard } from '../components/GlassCard';
import { Reservation, TimeSlot } from '../types';

const TIME_SLOTS: TimeSlot[] = [
  { id: '1', time: '16:00', available: true },
  { id: '2', time: '17:00', available: true },
  { id: '3', time: '18:00', available: false },
  { id: '4', time: '19:00', available: true },
  { id: '5', time: '20:00', available: true },
  { id: '6', time: '21:00', available: true },
  { id: '7', time: '22:00', available: false },
  { id: '8', time: '23:00', available: true },
];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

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

export const ReservationScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const scrollViewRef = useRef<ScrollView>(null);
  const successAnim = useRef(new Animated.Value(0)).current;
  
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [reservation, setReservation] = useState<Partial<Reservation>>({
    guests: 2,
    date: new Date(),
    time: '',
    name: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  const dates = generateDates();

  const formatDate = (date: Date) => {
    const days = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'];
    const months = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru'];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
      month: months[date.getMonth()],
    };
  };

  const handleSelectDate = (date: Date) => {
    Haptics.selectionAsync();
    setReservation({ ...reservation, date });
  };

  const handleSelectTime = (time: string) => {
    Haptics.selectionAsync();
    setReservation({ ...reservation, time });
  };

  const handleSelectGuests = (guests: number) => {
    Haptics.selectionAsync();
    setReservation({ ...reservation, guests });
  };

  const handleNextStep = () => {
    if (step === 1 && reservation.time) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setStep(2);
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
  };

  const handleSubmit = async () => {
    if (!reservation.name || !reservation.email || !reservation.phone) {
      Alert.alert('Uwaga', 'Proszę wypełnić wszystkie wymagane pola');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    
    // Mock API call - in real app, this would go to backend
    console.log('Reservation submitted:', reservation);
    
    setShowSuccess(true);
    Animated.spring(successAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  };

  const handleReset = () => {
    setShowSuccess(false);
    setStep(1);
    setReservation({
      guests: 2,
      date: new Date(),
      time: '',
      name: '',
      email: '',
      phone: '',
      specialRequests: '',
    });
    successAnim.setValue(0);
  };

  if (showSuccess) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar style="light" />
        <Animated.View
          style={[
            styles.successContainer,
            {
              transform: [{ scale: successAnim }],
              opacity: successAnim,
            },
          ]}
        >
          <Text style={styles.successIcon}>✓</Text>
          <Text style={styles.successTitle}>ZAREZERWOWANO</Text>
          <Text style={styles.successSubtitle}>
            Potwierdzenie zostało wysłane na {reservation.email}
          </Text>
          
          <GlassCard style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>DATA</Text>
              <Text style={styles.summaryValue}>
                {reservation.date?.toLocaleDateString('pl-PL')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>GODZINA</Text>
              <Text style={styles.summaryValue}>{reservation.time}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>GOŚCIE</Text>
              <Text style={styles.summaryValue}>{reservation.guests} os.</Text>
            </View>
          </GlassCard>

          <GlassButton
            title="Nowa rezerwacja"
            onPress={handleReset}
            variant="outline"
            style={{ marginTop: spacing.xl }}
          />
        </Animated.View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="light" />
      
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing.lg }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>REZERWACJA</Text>
          <Text style={styles.subtitle}>Zarezerwuj swój stolik</Text>
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={[styles.progressStep, step >= 1 && styles.progressStepActive]}>
            <Text style={[styles.progressText, step >= 1 && styles.progressTextActive]}>1</Text>
          </View>
          <View style={[styles.progressLine, step >= 2 && styles.progressLineActive]} />
          <View style={[styles.progressStep, step >= 2 && styles.progressStepActive]}>
            <Text style={[styles.progressText, step >= 2 && styles.progressTextActive]}>2</Text>
          </View>
        </View>

        {step === 1 && (
          <>
            {/* Guest Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>LICZBA GOŚCI</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.guestScroll}
              >
                {GUEST_OPTIONS.map((num) => (
                  <TouchableOpacity
                    key={num}
                    onPress={() => handleSelectGuests(num)}
                    style={[
                      styles.guestButton,
                      reservation.guests === num && styles.guestButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.guestText,
                        reservation.guests === num && styles.guestTextActive,
                      ]}
                    >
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
                  const isSelected = reservation.date?.toDateString() === date.toDateString();
                  const isToday = index === 0;
                  
                  return (
                    <TouchableOpacity
                      key={index}
                      onPress={() => handleSelectDate(date)}
                      style={[
                        styles.dateCard,
                        isSelected && styles.dateCardActive,
                      ]}
                    >
                      <Text style={[styles.dateDay, isSelected && styles.dateDayActive]}>
                        {isToday ? 'Dziś' : formatted.day}
                      </Text>
                      <Text style={[styles.dateNumber, isSelected && styles.dateNumberActive]}>
                        {formatted.date}
                      </Text>
                      <Text style={[styles.dateMonth, isSelected && styles.dateMonthActive]}>
                        {formatted.month}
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
                {TIME_SLOTS.map((slot) => (
                  <TouchableOpacity
                    key={slot.id}
                    onPress={() => slot.available && handleSelectTime(slot.time)}
                    disabled={!slot.available}
                    style={[
                      styles.timeSlot,
                      reservation.time === slot.time && styles.timeSlotActive,
                      !slot.available && styles.timeSlotDisabled,
                    ]}
                  >
                    <Text
                      style={[
                        styles.timeText,
                        reservation.time === slot.time && styles.timeTextActive,
                        !slot.available && styles.timeTextDisabled,
                      ]}
                    >
                      {slot.time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <GlassButton
              title="Dalej"
              onPress={handleNextStep}
              variant="primary"
              size="large"
              disabled={!reservation.time}
              style={{ marginTop: spacing.xl }}
            />
          </>
        )}

        {step === 2 && (
          <>
            {/* Contact Form */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>DANE KONTAKTOWE</Text>
              
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>IMIĘ I NAZWISKO *</Text>
                <TextInput
                  style={styles.input}
                  value={reservation.name}
                  onChangeText={(text) => setReservation({ ...reservation, name: text })}
                  placeholder="Jan Kowalski"
                  placeholderTextColor={colors.text.muted}
                  autoCapitalize="words"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>EMAIL *</Text>
                <TextInput
                  style={styles.input}
                  value={reservation.email}
                  onChangeText={(text) => setReservation({ ...reservation, email: text })}
                  placeholder="jan@example.com"
                  placeholderTextColor={colors.text.muted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>TELEFON *</Text>
                <TextInput
                  style={styles.input}
                  value={reservation.phone}
                  onChangeText={(text) => setReservation({ ...reservation, phone: text })}
                  placeholder="+48 123 456 789"
                  placeholderTextColor={colors.text.muted}
                  keyboardType="phone-pad"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>SPECJALNE ŻYCZENIA</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={reservation.specialRequests}
                  onChangeText={(text) => setReservation({ ...reservation, specialRequests: text })}
                  placeholder="Np. stolik przy oknie, urodziny..."
                  placeholderTextColor={colors.text.muted}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </View>

            {/* Summary */}
            <GlassCard style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>PODSUMOWANIE</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>DATA</Text>
                <Text style={styles.summaryValue}>
                  {reservation.date?.toLocaleDateString('pl-PL')}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>GODZINA</Text>
                <Text style={styles.summaryValue}>{reservation.time}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>GOŚCIE</Text>
                <Text style={styles.summaryValue}>{reservation.guests} os.</Text>
              </View>
            </GlassCard>

            <View style={styles.buttonRow}>
              <GlassButton
                title="Wstecz"
                onPress={() => setStep(1)}
                variant="outline"
                style={{ flex: 1 }}
              />
              <GlassButton
                title="Zarezerwuj"
                onPress={handleSubmit}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </KeyboardAvoidingView>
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
  },
  header: {
    marginBottom: spacing.xl,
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
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  progressStep: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStepActive: {
    backgroundColor: colors.secondary.gold,
    borderColor: colors.secondary.gold,
  },
  progressText: {
    ...typography.body,
    color: colors.text.muted,
  },
  progressTextActive: {
    color: colors.primary.dark,
    fontWeight: '600',
  },
  progressLine: {
    width: 80,
    height: 1,
    backgroundColor: colors.ui.border,
    marginHorizontal: spacing.sm,
  },
  progressLineActive: {
    backgroundColor: colors.secondary.gold,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  guestScroll: {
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
    width: 70,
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
    fontSize: 24,
    color: colors.text.primary,
    marginVertical: spacing.xs,
  },
  dateNumberActive: {
    color: colors.primary.dark,
  },
  dateMonth: {
    ...typography.caption,
    color: colors.text.muted,
  },
  dateMonthActive: {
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
  timeSlotDisabled: {
    opacity: 0.3,
  },
  timeText: {
    ...typography.body,
    color: colors.text.primary,
  },
  timeTextActive: {
    color: colors.primary.dark,
    fontWeight: '600',
  },
  timeTextDisabled: {
    color: colors.text.muted,
  },
  inputGroup: {
    marginBottom: spacing.lg,
  },
  inputLabel: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.background.glass,
    borderWidth: 1,
    borderColor: colors.ui.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text.primary,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  summaryCard: {
    marginTop: spacing.md,
  },
  summaryTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  summaryValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  successIcon: {
    fontSize: 80,
    color: colors.secondary.gold,
    marginBottom: spacing.lg,
  },
  successTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 32,
    letterSpacing: 6,
    color: colors.secondary.cream,
    marginBottom: spacing.md,
  },
  successSubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
});

export default ReservationScreen;

