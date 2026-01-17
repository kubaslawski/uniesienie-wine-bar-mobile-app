import React, { useState, useRef } from 'react';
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
import { colors, typography, spacing, borderRadius } from '../theme';
import { GlassCard } from '../components/GlassCard';

const { width } = Dimensions.get('window');

type MenuCategory = 'wino' | 'tapas' | 'sery' | 'desery' | 'napoje';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  tags?: string[];
}

interface MenuSection {
  category: MenuCategory;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

const MENU_DATA: MenuSection[] = [
  {
    category: 'wino',
    title: 'WINO',
    subtitle: 'Starannie wyselekcjonowana kolekcja',
    items: [
      {
        id: 'w1',
        name: 'Barolo Riserva 2018',
        description: 'Piemont, Włochy • Nebbiolo • Pełne, eleganckie',
        price: '89/320',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=300',
        tags: ['Czerwone', 'Wytrawne'],
      },
      {
        id: 'w2',
        name: 'Châteauneuf-du-Pape 2019',
        description: 'Dolina Rodanu, Francja • Grenache blend • Owocowe',
        price: '75/280',
        image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=300',
        tags: ['Czerwone', 'Średnio wytrawne'],
      },
      {
        id: 'w3',
        name: 'Sancerre 2021',
        description: 'Dolina Loary, Francja • Sauvignon Blanc • Świeże',
        price: '55/190',
        image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=300',
        tags: ['Białe', 'Wytrawne'],
      },
      {
        id: 'w4',
        name: 'Amarone della Valpolicella 2017',
        description: 'Veneto, Włochy • Corvina blend • Intensywne',
        price: '95/350',
        tags: ['Czerwone', 'Wytrawne'],
      },
      {
        id: 'w5',
        name: 'Champagne Brut Reserve',
        description: 'Szampania, Francja • Chardonnay & Pinot Noir',
        price: '65/240',
        tags: ['Musujące', 'Brut'],
      },
      {
        id: 'w6',
        name: 'Prosecco Superiore DOCG',
        description: 'Veneto, Włochy • Glera • Lekkie i orzeźwiające',
        price: '35/120',
        tags: ['Musujące', 'Extra Dry'],
      },
    ],
  },
  {
    category: 'tapas',
    title: 'TAPAS',
    subtitle: 'Hiszpańskie smaki w najlepszym wydaniu',
    items: [
      {
        id: 't1',
        name: 'Jamón Ibérico de Bellota',
        description: 'Szynka iberico 36-miesięczna, grissini',
        price: '89',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300',
      },
      {
        id: 't2',
        name: 'Patatas Bravas',
        description: 'Ziemniaki z sosem aioli i salsa brava',
        price: '32',
      },
      {
        id: 't3',
        name: 'Gambas al Ajillo',
        description: 'Krewetki w oliwie z czosnkiem i chili',
        price: '54',
        image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=300',
      },
      {
        id: 't4',
        name: 'Pulpo a la Gallega',
        description: 'Ośmiornica z papryką wędzoną i ziemniakami',
        price: '68',
      },
      {
        id: 't5',
        name: 'Croquetas de Jamón',
        description: 'Kremowe krokiety z szynką serrano',
        price: '38',
      },
      {
        id: 't6',
        name: 'Pimientos de Padrón',
        description: 'Smażone papryczki z solą morską',
        price: '28',
      },
    ],
  },
  {
    category: 'sery',
    title: 'SERY & WĘDLINY',
    subtitle: 'Deski degustacyjne',
    items: [
      {
        id: 's1',
        name: 'Deska Serów Premium',
        description: 'Manchego, Gorgonzola, Brie, Comté • orzechy, miód',
        price: '78',
        image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=300',
      },
      {
        id: 's2',
        name: 'Deska Włoska',
        description: 'Prosciutto, Salame Milano, Bresaola • grisini, oliwki',
        price: '85',
      },
      {
        id: 's3',
        name: 'Deska Chef\'s Selection',
        description: 'Mix serów i wędlin sezonowych dla 2 osób',
        price: '128',
      },
    ],
  },
  {
    category: 'desery',
    title: 'DESERY',
    subtitle: 'Słodkie zakończenie wieczoru',
    items: [
      {
        id: 'd1',
        name: 'Crema Catalana',
        description: 'Klasyczny hiszpański krem z karmelową skorupką',
        price: '32',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300',
      },
      {
        id: 'd2',
        name: 'Churros con Chocolate',
        description: 'Ciepłe churros z sosem czekoladowym',
        price: '28',
      },
      {
        id: 'd3',
        name: 'Selekcja Czekolad',
        description: 'Belgijskie pralinki i trufle',
        price: '45',
      },
    ],
  },
  {
    category: 'napoje',
    title: 'NAPOJE',
    subtitle: 'Bez alkoholu i ciepłe napoje',
    items: [
      {
        id: 'n1',
        name: 'Espresso / Lungo',
        description: 'Lavazza Super Crema',
        price: '12/14',
      },
      {
        id: 'n2',
        name: 'Cappuccino / Flat White',
        description: 'Z mlekiem owsianym +3 PLN',
        price: '16/18',
      },
      {
        id: 'n3',
        name: 'Herbata Premium',
        description: 'Selekcja Dammann Frères',
        price: '18',
      },
      {
        id: 'n4',
        name: 'Woda Mineralna',
        description: 'San Pellegrino / Acqua Panna 750ml',
        price: '18',
      },
    ],
  },
];

const CATEGORIES: { key: MenuCategory; label: string }[] = [
  { key: 'wino', label: 'WINO' },
  { key: 'tapas', label: 'TAPAS' },
  { key: 'sery', label: 'SERY' },
  { key: 'desery', label: 'DESERY' },
  { key: 'napoje', label: 'NAPOJE' },
];

export const MenuScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('wino');
  const scrollViewRef = useRef<ScrollView>(null);
  const [sectionOffsets, setSectionOffsets] = useState<Record<string, number>>({});

  const handleCategoryPress = (category: MenuCategory) => {
    setActiveCategory(category);
    const offset = sectionOffsets[category];
    if (offset !== undefined) {
      scrollViewRef.current?.scrollTo({ y: offset - 120, animated: true });
    }
  };

  const handleSectionLayout = (category: MenuCategory, y: number) => {
    setSectionOffsets((prev) => ({ ...prev, [category]: y }));
  };

  const activeSection = MENU_DATA.find((s) => s.category === activeCategory);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>MENU</Text>
        <Text style={styles.subtitle}>Kieliszek / Butelka</Text>
      </View>

      {/* Category Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.key}
              onPress={() => handleCategoryPress(cat.key)}
              style={[
                styles.tab,
                activeCategory === cat.key && styles.tabActive,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeCategory === cat.key && styles.tabTextActive,
                ]}
              >
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Menu Content */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {MENU_DATA.map((section) => (
          <View
            key={section.category}
            style={styles.section}
            onLayout={(e) => handleSectionLayout(section.category, e.nativeEvent.layout.y)}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
            </View>

            {section.items.map((item, index) => (
              <View key={item.id}>
                <GlassCard style={styles.menuItem}>
                  {item.image && (
                    <Image source={{ uri: item.image }} style={styles.itemImage} />
                  )}
                  <View style={[styles.itemContent, !item.image && styles.itemContentFull]}>
                    <View style={styles.itemHeader}>
                      <Text style={styles.itemName}>{item.name}</Text>
                      <Text style={styles.itemPrice}>{item.price} PLN</Text>
                    </View>
                    <Text style={styles.itemDescription}>{item.description}</Text>
                    {item.tags && (
                      <View style={styles.tagsContainer}>
                        {item.tags.map((tag, i) => (
                          <View key={i} style={styles.tag}>
                            <Text style={styles.tagText}>{tag}</Text>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                </GlassCard>
                {index < section.items.length - 1 && <View style={styles.itemDivider} />}
              </View>
            ))}
          </View>
        ))}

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
    ...typography.caption,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  tabsContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.borderLight,
  },
  tabsScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.md,
  },
  tab: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: colors.secondary.gold,
  },
  tabText: {
    ...typography.caption,
    color: colors.text.muted,
    letterSpacing: 2,
  },
  tabTextActive: {
    color: colors.secondary.gold,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  section: {
    marginBottom: spacing.xxl,
  },
  sectionHeader: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.divider,
  },
  sectionTitle: {
    fontFamily: Platform.OS === 'ios' ? 'Didot' : 'serif',
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 6,
    color: colors.secondary.cream,
  },
  sectionSubtitle: {
    ...typography.caption,
    color: colors.secondary.gold,
    marginTop: spacing.xs,
  },
  menuItem: {
    flexDirection: 'row',
    padding: spacing.md,
    overflow: 'hidden',
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.sm,
    marginRight: spacing.md,
  },
  itemContent: {
    flex: 1,
  },
  itemContentFull: {
    paddingVertical: spacing.xs,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  itemName: {
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    fontSize: 16,
    color: colors.text.primary,
    flex: 1,
    marginRight: spacing.sm,
  },
  itemPrice: {
    fontFamily: Platform.OS === 'ios' ? 'Avenir' : 'sans-serif',
    fontSize: 14,
    fontWeight: '600',
    color: colors.secondary.gold,
  },
  itemDescription: {
    ...typography.caption,
    color: colors.text.muted,
    lineHeight: 18,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    backgroundColor: colors.background.glass,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.ui.borderLight,
  },
  tagText: {
    fontSize: 10,
    letterSpacing: 0.5,
    color: colors.text.muted,
  },
  itemDivider: {
    height: spacing.sm,
  },
});

export default MenuScreen;

