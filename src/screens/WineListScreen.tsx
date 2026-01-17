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
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import Svg, { Path, Circle, G } from 'react-native-svg';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';

const { width, height } = Dimensions.get('window');

interface Wine {
  id: string;
  name: string;
  producer: string;
  year: number;
  grape: string;
  type: 'red' | 'white' | 'rose' | 'sparkling' | 'dessert';
  region: string;
  country: string;
  priceGlass: number;
  priceBottle: number;
  description: string;
  image: string;
  rating?: number;
  new?: boolean;
  sommerlierPick?: boolean;
}

interface Country {
  code: string;
  name: string;
  flag: string;
  regions: string[];
  color: string;
}

const COUNTRIES: Country[] = [
  { code: 'IT', name: 'Włochy', flag: '🇮🇹', regions: ['Toskania', 'Piemont', 'Veneto', 'Sycylia'], color: '#4A7C59' },
  { code: 'FR', name: 'Francja', flag: '🇫🇷', regions: ['Burgundia', 'Bordeaux', 'Szampania', 'Dolina Loary', 'Dolina Rodanu'], color: '#5A6B9E' },
  { code: 'ES', name: 'Hiszpania', flag: '🇪🇸', regions: ['Rioja', 'Ribera del Duero', 'Priorat', 'Penedès'], color: '#9E5A5A' },
  { code: 'PT', name: 'Portugalia', flag: '🇵🇹', regions: ['Douro', 'Alentejo', 'Vinho Verde'], color: '#5A9E7C' },
  { code: 'DE', name: 'Niemcy', flag: '🇩🇪', regions: ['Mosel', 'Rheingau', 'Pfalz'], color: '#9E9E5A' },
  { code: 'AT', name: 'Austria', flag: '🇦🇹', regions: ['Wachau', 'Burgenland'], color: '#7C5A9E' },
  { code: 'AR', name: 'Argentyna', flag: '🇦🇷', regions: ['Mendoza', 'Salta'], color: '#5A7C9E' },
  { code: 'CL', name: 'Chile', flag: '🇨🇱', regions: ['Valle Central', 'Colchagua'], color: '#9E5A7C' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', regions: ['Barossa Valley', 'Margaret River'], color: '#D9734A' },
  { code: 'NZ', name: 'Nowa Zelandia', flag: '🇳🇿', regions: ['Marlborough', 'Central Otago'], color: '#4A90D9' },
];

const WINES: Wine[] = [
  // Italy
  { id: '1', name: 'Barolo Riserva', producer: 'Giacomo Conterno', year: 2018, grape: 'Nebbiolo', type: 'red', region: 'Piemont', country: 'IT', priceGlass: 85, priceBottle: 320, description: 'Elegancki, pełny aromat z nutami dojrzałych wiśni, róż i przypraw', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400', rating: 97, sommerlierPick: true },
  { id: '2', name: 'Brunello di Montalcino', producer: 'Biondi-Santi', year: 2017, grape: 'Sangiovese', type: 'red', region: 'Toskania', country: 'IT', priceGlass: 75, priceBottle: 280, description: 'Intensywny, kompleksowy z nutami czarnej porzeczki i cedru', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400', rating: 95 },
  { id: '3', name: 'Amarone della Valpolicella', producer: 'Giuseppe Quintarelli', year: 2015, grape: 'Corvina blend', type: 'red', region: 'Veneto', country: 'IT', priceGlass: 95, priceBottle: 380, description: 'Potężne, bogate aromaty suszonych owoców i czekolady', image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400', rating: 98, new: true },
  { id: '4', name: 'Chianti Classico Riserva', producer: 'Fontodi', year: 2019, grape: 'Sangiovese', type: 'red', region: 'Toskania', country: 'IT', priceGlass: 45, priceBottle: 165, description: 'Harmonijny z nutami wiśni, fiołków i ziół', image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400' },
  
  // France
  { id: '5', name: 'Châteauneuf-du-Pape', producer: 'Château Rayas', year: 2019, grape: 'Grenache', type: 'red', region: 'Dolina Rodanu', country: 'FR', priceGlass: 75, priceBottle: 280, description: 'Intensywne aromaty ciemnych owoców i lawendy', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', rating: 96 },
  { id: '6', name: 'Gevrey-Chambertin 1er Cru', producer: 'Domaine Rousseau', year: 2020, grape: 'Pinot Noir', type: 'red', region: 'Burgundia', country: 'FR', priceGlass: 95, priceBottle: 420, description: 'Elegancki z nutami czerwonych owoców i ziemi', image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400', rating: 94, sommerlierPick: true },
  { id: '7', name: 'Sancerre', producer: 'Domaine Vacheron', year: 2022, grape: 'Sauvignon Blanc', type: 'white', region: 'Dolina Loary', country: 'FR', priceGlass: 55, priceBottle: 190, description: 'Świeże, mineralne z aromatami cytrusów', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400' },
  { id: '8', name: 'Champagne Grand Cru Brut', producer: 'Krug', year: 2012, grape: 'Chardonnay/Pinot Noir', type: 'sparkling', region: 'Szampania', country: 'FR', priceGlass: 120, priceBottle: 580, description: 'Kompleksowy z nutami brioche i cytrusów', image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400', rating: 98, new: true },
  { id: '9', name: 'Chablis Grand Cru Les Clos', producer: 'Domaine Raveneau', year: 2021, grape: 'Chardonnay', type: 'white', region: 'Burgundia', country: 'FR', priceGlass: 85, priceBottle: 350, description: 'Mineralne, eleganckie z nutami cytrusów i kredy', image: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=400', rating: 97 },
  
  // Spain
  { id: '10', name: 'Vega Sicilia Único', producer: 'Vega Sicilia', year: 2013, grape: 'Tempranillo/Cabernet', type: 'red', region: 'Ribera del Duero', country: 'ES', priceGlass: 150, priceBottle: 650, description: 'Legendarne hiszpańskie wino o niezwykłej głębi', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400', rating: 99, sommerlierPick: true },
  { id: '11', name: 'Rioja Gran Reserva', producer: 'López de Heredia', year: 2010, grape: 'Tempranillo', type: 'red', region: 'Rioja', country: 'ES', priceGlass: 65, priceBottle: 240, description: 'Klasyczne Rioja z nutami wanilii i skóry', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400', rating: 94 },
  { id: '12', name: 'Priorat', producer: 'Álvaro Palacios', year: 2020, grape: 'Garnacha/Cariñena', type: 'red', region: 'Priorat', country: 'ES', priceGlass: 55, priceBottle: 195, description: 'Intensywne z nutami łupku i czarnych owoców', image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400' },
  
  // Portugal
  { id: '13', name: 'Vintage Port', producer: 'Taylor\'s', year: 2017, grape: 'Touriga Nacional blend', type: 'dessert', region: 'Douro', country: 'PT', priceGlass: 45, priceBottle: 180, description: 'Słodkie z nutami suszonych śliwek i czekolady', image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400', rating: 96 },
  
  // Germany
  { id: '14', name: 'Riesling Spätlese', producer: 'Egon Müller', year: 2021, grape: 'Riesling', type: 'white', region: 'Mosel', country: 'DE', priceGlass: 65, priceBottle: 250, description: 'Elegankie z nutami brzoskwini i mineralności', image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400', rating: 95, new: true },
  
  // Argentina
  { id: '15', name: 'Malbec Reserva', producer: 'Catena Zapata', year: 2020, grape: 'Malbec', type: 'red', region: 'Mendoza', country: 'AR', priceGlass: 45, priceBottle: 160, description: 'Owocowe z nutami śliwek i wanilii', image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400' },
  
  // Australia
  { id: '16', name: 'Shiraz Barossa', producer: 'Penfolds', year: 2019, grape: 'Shiraz', type: 'red', region: 'Barossa Valley', country: 'AU', priceGlass: 55, priceBottle: 195, description: 'Pełne z nutami ciemnych owoców i pieprzu', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400', rating: 93 },
  
  // New Zealand
  { id: '17', name: 'Sauvignon Blanc', producer: 'Cloudy Bay', year: 2023, grape: 'Sauvignon Blanc', type: 'white', region: 'Marlborough', country: 'NZ', priceGlass: 42, priceBottle: 145, description: 'Aromatyczne z nutami marakui i grejpfruta', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400' },
];

type ViewMode = 'country' | 'type' | 'all';
type WineType = 'all' | 'red' | 'white' | 'rose' | 'sparkling' | 'dessert';

const WINE_TYPES: { key: WineType; label: string; color: string }[] = [
  { key: 'all', label: 'Wszystkie', color: colors.secondary.gold },
  { key: 'red', label: 'Czerwone', color: '#8B4A5A' },
  { key: 'white', label: 'Białe', color: '#D4C4A8' },
  { key: 'rose', label: 'Różowe', color: '#D9A1A1' },
  { key: 'sparkling', label: 'Musujące', color: '#A8C4D4' },
  { key: 'dessert', label: 'Deserowe', color: '#C4A8D4' },
];

export const WineListScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [viewMode, setViewMode] = useState<ViewMode>('country');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<WineType>('all');
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const getFilteredWines = () => {
    let filtered = WINES;
    
    if (selectedCountry) {
      filtered = filtered.filter(w => w.country === selectedCountry);
    }
    if (selectedRegion) {
      filtered = filtered.filter(w => w.region === selectedRegion);
    }
    if (selectedType !== 'all') {
      filtered = filtered.filter(w => w.type === selectedType);
    }
    
    return filtered;
  };

  const handleSelectCountry = (code: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (selectedCountry === code) {
      setSelectedCountry(null);
      setSelectedRegion(null);
    } else {
      setSelectedCountry(code);
      setSelectedRegion(null);
    }
  };

  const handleSelectRegion = (region: string) => {
    Haptics.selectionAsync();
    setSelectedRegion(selectedRegion === region ? null : region);
  };

  const handleSelectWine = (wine: Wine) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedWine(wine);
  };

  const filteredWines = getFilteredWines();
  const selectedCountryData = COUNTRIES.find(c => c.code === selectedCountry);

  const renderWineCard = (wine: Wine, index: number) => (
    <Animated.View
      key={wine.id}
      style={{
        opacity: fadeAnim,
        transform: [{
          translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [30 + index * 10, 0],
          }),
        }],
      }}
    >
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => handleSelectWine(wine)}
      >
        <GlassCard style={styles.wineCard}>
          <Image source={{ uri: wine.image }} style={styles.wineImage} />
          <View style={styles.wineContent}>
            <View style={styles.wineHeader}>
              <View style={styles.wineBadges}>
                {wine.new && (
                  <View style={styles.newBadge}>
                    <Text style={styles.newBadgeText}>NOWOŚĆ</Text>
                  </View>
                )}
                {wine.sommerlierPick && (
                  <View style={styles.pickBadge}>
                    <Text style={styles.pickBadgeText}>⭐ SOMMELIER</Text>
                  </View>
                )}
              </View>
              {wine.rating && (
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>{wine.rating}</Text>
                </View>
              )}
            </View>
            <Text style={styles.wineName} numberOfLines={1}>{wine.name}</Text>
            <Text style={styles.wineProducer}>{wine.producer}, {wine.year}</Text>
            <Text style={styles.wineGrape}>{wine.grape}</Text>
            <View style={styles.winePrices}>
              <View style={styles.priceItem}>
                <Text style={styles.priceLabel}>Kieliszek</Text>
                <Text style={styles.priceValue}>{wine.priceGlass} zł</Text>
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceItem}>
                <Text style={styles.priceLabel}>Butelka</Text>
                <Text style={styles.priceValue}>{wine.priceBottle} zł</Text>
              </View>
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />

      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.title}>KARTA WIN</Text>
        <Text style={styles.subtitle}>{WINES.length} etykiet z całego świata</Text>
      </Animated.View>

      {/* View Mode Toggle */}
      <View style={styles.viewModeContainer}>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'country' && styles.viewModeButtonActive]}
          onPress={() => {
            Haptics.selectionAsync();
            setViewMode('country');
          }}
        >
          <Text style={[styles.viewModeText, viewMode === 'country' && styles.viewModeTextActive]}>
            🌍 Kraje
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'type' && styles.viewModeButtonActive]}
          onPress={() => {
            Haptics.selectionAsync();
            setViewMode('type');
          }}
        >
          <Text style={[styles.viewModeText, viewMode === 'type' && styles.viewModeTextActive]}>
            🍷 Typ
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.viewModeButton, viewMode === 'all' && styles.viewModeButtonActive]}
          onPress={() => {
            Haptics.selectionAsync();
            setViewMode('all');
            setSelectedCountry(null);
            setSelectedRegion(null);
          }}
        >
          <Text style={[styles.viewModeText, viewMode === 'all' && styles.viewModeTextActive]}>
            📋 Wszystkie
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {viewMode === 'country' && (
          <>
            {/* Country Grid */}
            <View style={styles.countryGrid}>
              {COUNTRIES.map((country) => {
                const wineCount = WINES.filter(w => w.country === country.code).length;
                const isSelected = selectedCountry === country.code;
                
                return (
                  <TouchableOpacity
                    key={country.code}
                    style={[
                      styles.countryCard,
                      isSelected && { borderColor: country.color, borderWidth: 2 },
                    ]}
                    onPress={() => handleSelectCountry(country.code)}
                    activeOpacity={0.8}
                  >
                    <LinearGradient
                      colors={[
                        isSelected ? country.color + '40' : 'rgba(245, 240, 232, 0.08)',
                        isSelected ? country.color + '20' : 'rgba(245, 240, 232, 0.02)',
                      ]}
                      style={styles.countryGradient}
                    >
                      <Text style={styles.countryFlag}>{country.flag}</Text>
                      <Text style={styles.countryName}>{country.name}</Text>
                      <Text style={styles.countryCount}>{wineCount} win</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Selected Country Regions */}
            {selectedCountryData && (
              <Animated.View style={[styles.regionsSection, { opacity: fadeAnim }]}>
                <Text style={styles.sectionTitle}>
                  {selectedCountryData.flag} REGIONY {selectedCountryData.name.toUpperCase()}
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.regionsScroll}
                >
                  {selectedCountryData.regions.map((region) => {
                    const regionWines = WINES.filter(
                      w => w.country === selectedCountry && w.region === region
                    ).length;
                    const isSelected = selectedRegion === region;
                    
                    return (
                      <TouchableOpacity
                        key={region}
                        style={[
                          styles.regionChip,
                          isSelected && {
                            backgroundColor: selectedCountryData.color,
                            borderColor: selectedCountryData.color,
                          },
                        ]}
                        onPress={() => handleSelectRegion(region)}
                      >
                        <Text
                          style={[
                            styles.regionText,
                            isSelected && { color: colors.primary.dark },
                          ]}
                        >
                          {region} ({regionWines})
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </Animated.View>
            )}
          </>
        )}

        {viewMode === 'type' && (
          <View style={styles.typeGrid}>
            {WINE_TYPES.map((type) => {
              const typeCount = type.key === 'all'
                ? WINES.length
                : WINES.filter(w => w.type === type.key).length;
              const isSelected = selectedType === type.key;
              
              return (
                <TouchableOpacity
                  key={type.key}
                  style={[
                    styles.typeCard,
                    isSelected && { borderColor: type.color, borderWidth: 2 },
                  ]}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setSelectedType(type.key);
                  }}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.typeIndicator,
                      { backgroundColor: type.color },
                    ]}
                  />
                  <Text style={styles.typeName}>{type.label}</Text>
                  <Text style={styles.typeCount}>{typeCount}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Wine List */}
        {(selectedCountry || viewMode === 'type' || viewMode === 'all') && (
          <View style={styles.wineListSection}>
            <View style={styles.wineListHeader}>
              <Text style={styles.sectionTitle}>
                {viewMode === 'country' && selectedRegion
                  ? selectedRegion.toUpperCase()
                  : viewMode === 'type' && selectedType !== 'all'
                    ? WINE_TYPES.find(t => t.key === selectedType)?.label.toUpperCase()
                    : 'WINA'}
              </Text>
              <Text style={styles.wineCount}>{filteredWines.length} pozycji</Text>
            </View>
            
            {filteredWines.map((wine, index) => renderWineCard(wine, index))}
          </View>
        )}

        {/* Sommelier Picks */}
        {viewMode === 'all' && !selectedCountry && (
          <View style={styles.picksSection}>
            <View style={styles.picksHeader}>
              <Text style={styles.picksTitle}>⭐ WYBÓR SOMMELIERA</Text>
              <Text style={styles.picksSubtitle}>Nasze rekomendacje na ten sezon</Text>
            </View>
            {WINES.filter(w => w.sommerlierPick).map((wine, index) =>
              renderWineCard(wine, index)
            )}
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Wine Detail Modal */}
      {selectedWine && (
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={() => setSelectedWine(null)}
          />
          <Animated.View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image source={{ uri: selectedWine.image }} style={styles.modalImage} />
              <LinearGradient
                colors={['transparent', colors.primary.dark]}
                style={styles.modalImageGradient}
              />
              
              <View style={styles.modalBody}>
                <View style={styles.modalBadges}>
                  {selectedWine.new && (
                    <View style={styles.newBadge}>
                      <Text style={styles.newBadgeText}>NOWOŚĆ</Text>
                    </View>
                  )}
                  {selectedWine.sommerlierPick && (
                    <View style={styles.pickBadge}>
                      <Text style={styles.pickBadgeText}>⭐ WYBÓR SOMMELIERA</Text>
                    </View>
                  )}
                  {selectedWine.rating && (
                    <View style={styles.modalRatingBadge}>
                      <Text style={styles.modalRatingText}>{selectedWine.rating}/100</Text>
                    </View>
                  )}
                </View>

                <Text style={styles.modalWineName}>{selectedWine.name}</Text>
                <Text style={styles.modalProducer}>{selectedWine.producer}</Text>

                <View style={styles.modalDetails}>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>ROCZNIK</Text>
                    <Text style={styles.detailValue}>{selectedWine.year}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>SZCZEP</Text>
                    <Text style={styles.detailValue}>{selectedWine.grape}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>REGION</Text>
                    <Text style={styles.detailValue}>{selectedWine.region}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>KRAJ</Text>
                    <Text style={styles.detailValue}>
                      {COUNTRIES.find(c => c.code === selectedWine.country)?.flag}{' '}
                      {COUNTRIES.find(c => c.code === selectedWine.country)?.name}
                    </Text>
                  </View>
                </View>

                <Text style={styles.modalDescription}>{selectedWine.description}</Text>

                <View style={styles.modalPrices}>
                  <View style={styles.modalPriceCard}>
                    <Text style={styles.modalPriceLabel}>KIELISZEK</Text>
                    <Text style={styles.modalPriceValue}>{selectedWine.priceGlass} PLN</Text>
                    <Text style={styles.modalPriceNote}>150ml</Text>
                  </View>
                  <View style={styles.modalPriceCard}>
                    <Text style={styles.modalPriceLabel}>BUTELKA</Text>
                    <Text style={styles.modalPriceValue}>{selectedWine.priceBottle} PLN</Text>
                    <Text style={styles.modalPriceNote}>750ml</Text>
                  </View>
                </View>
              </View>
            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedWine(null)}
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
  viewModeContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  viewModeButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
  },
  viewModeButtonActive: {
    backgroundColor: colors.secondary.cream,
    borderColor: colors.secondary.cream,
  },
  viewModeText: {
    ...typography.caption,
    color: colors.text.muted,
  },
  viewModeTextActive: {
    color: colors.primary.dark,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  countryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  countryCard: {
    width: (width - spacing.lg * 2 - spacing.sm * 2) / 3,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  countryGradient: {
    padding: spacing.md,
    alignItems: 'center',
  },
  countryFlag: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  countryName: {
    ...typography.caption,
    color: colors.text.primary,
    textAlign: 'center',
  },
  countryCount: {
    fontSize: 10,
    color: colors.text.muted,
    marginTop: 2,
  },
  regionsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.secondary.gold,
    marginBottom: spacing.md,
  },
  regionsScroll: {
    gap: spacing.sm,
  },
  regionChip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  regionText: {
    ...typography.caption,
    color: colors.text.primary,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  typeCard: {
    width: (width - spacing.lg * 2 - spacing.sm) / 2,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.ui.border,
    backgroundColor: colors.background.glass,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  typeIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  typeName: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  typeCount: {
    ...typography.caption,
    color: colors.text.muted,
  },
  wineListSection: {
    marginBottom: spacing.xl,
  },
  wineListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  wineCount: {
    ...typography.caption,
    color: colors.text.muted,
  },
  wineCard: {
    flexDirection: 'row',
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  wineImage: {
    width: 80,
    height: 100,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background.glass,
  },
  wineContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  wineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  wineBadges: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  newBadge: {
    backgroundColor: '#4A7C59',
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
    borderRadius: 3,
  },
  newBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: colors.secondary.cream,
    letterSpacing: 0.5,
  },
  pickBadge: {
    backgroundColor: colors.secondary.gold,
    paddingHorizontal: spacing.xs,
    paddingVertical: 1,
    borderRadius: 3,
  },
  pickBadgeText: {
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.dark,
  },
  ratingBadge: {
    backgroundColor: colors.secondary.gold,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary.dark,
  },
  wineName: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 15,
    color: colors.text.primary,
  },
  wineProducer: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  wineGrape: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginTop: 2,
  },
  winePrices: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  priceItem: {},
  priceLabel: {
    fontSize: 9,
    color: colors.text.muted,
    letterSpacing: 0.5,
  },
  priceValue: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  priceDivider: {
    width: 1,
    height: 20,
    backgroundColor: colors.ui.border,
  },
  picksSection: {
    marginBottom: spacing.xl,
  },
  picksHeader: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.divider,
  },
  picksTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 24,
    color: colors.secondary.cream,
  },
  picksSubtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: spacing.xs,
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
    height: 240,
  },
  modalImageGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 240,
  },
  modalBody: {
    padding: spacing.lg,
  },
  modalBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  modalRatingBadge: {
    backgroundColor: colors.secondary.gold,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  modalRatingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary.dark,
  },
  modalWineName: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    color: colors.secondary.cream,
  },
  modalProducer: {
    ...typography.body,
    color: colors.secondary.gold,
    marginTop: spacing.xs,
  },
  modalDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.lg,
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  detailItem: {
    width: '45%',
  },
  detailLabel: {
    ...typography.caption,
    color: colors.text.muted,
    marginBottom: 2,
  },
  detailValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  modalDescription: {
    ...typography.body,
    color: colors.text.muted,
    lineHeight: 24,
    marginTop: spacing.lg,
    fontStyle: 'italic',
  },
  modalPrices: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xl,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  modalPriceCard: {
    flex: 1,
    backgroundColor: colors.background.glass,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  modalPriceLabel: {
    ...typography.caption,
    color: colors.text.muted,
  },
  modalPriceValue: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 24,
    color: colors.secondary.cream,
    marginVertical: spacing.xs,
  },
  modalPriceNote: {
    fontSize: 10,
    color: colors.text.muted,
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

export default WineListScreen;

