import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  FlatList,
  Modal,
  Animated,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, borderRadius } from '../theme';
import { GalleryImage } from '../types';

const { width, height } = Dimensions.get('window');
const COLUMN_COUNT = 2;
const ITEM_SPACING = spacing.sm;
const ITEM_WIDTH = (width - spacing.lg * 2 - ITEM_SPACING) / COLUMN_COUNT;

const GALLERY_CATEGORIES = ['wszystko', 'wnętrze', 'wino', 'jedzenie', 'wydarzenia'] as const;
type Category = typeof GALLERY_CATEGORIES[number];

const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', title: 'Eleganckie wnętrze', category: 'interior' },
  { id: '2', uri: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600', title: 'Wino czerwone', category: 'wine' },
  { id: '3', uri: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=600', title: 'Tapas selekcja', category: 'food' },
  { id: '4', uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', title: 'Atmosfera wieczoru', category: 'interior' },
  { id: '5', uri: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600', title: 'Kolekcja win', category: 'wine' },
  { id: '6', uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600', title: 'Danie dnia', category: 'food' },
  { id: '7', uri: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=600', title: 'Degustacja', category: 'events' },
  { id: '8', uri: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600', title: 'Wieczór przy winie', category: 'events' },
  { id: '9', uri: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600', title: 'Bar', category: 'interior' },
  { id: '10', uri: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600', title: 'Białe wino', category: 'wine' },
  { id: '11', uri: 'https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=600', title: 'Sery i wędliny', category: 'food' },
  { id: '12', uri: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600', title: 'Wnętrze lokalu', category: 'interior' },
  { id: '13', uri: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600', title: 'Wino na stole', category: 'wine' },
  { id: '14', uri: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600', title: 'Przekąski', category: 'food' },
  { id: '15', uri: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600', title: 'Wydarzenie specjalne', category: 'events' },
  { id: '16', uri: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=600', title: 'Degustacja win', category: 'wine' },
];

const categoryMapping: Record<Category, string | null> = {
  'wszystko': null,
  'wnętrze': 'interior',
  'wino': 'wine',
  'jedzenie': 'food',
  'wydarzenia': 'events',
};

export const GalleryScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const [selectedCategory, setSelectedCategory] = useState<Category>('wszystko');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const filteredImages = selectedCategory === 'wszystko'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === categoryMapping[selectedCategory]);

  const openImage = useCallback((image: GalleryImage) => {
    setSelectedImage(image);
    setModalVisible(true);
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const closeImage = useCallback(() => {
    Animated.timing(scaleAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(false);
      setSelectedImage(null);
    });
  }, [scaleAnim]);

  const renderItem = useCallback(({ item, index }: { item: GalleryImage; index: number }) => {
    const isLeft = index % 2 === 0;
    // Create masonry effect with varying heights
    const heightMultiplier = index % 3 === 0 ? 1.4 : index % 3 === 1 ? 1 : 1.2;
    
    return (
      <TouchableOpacity
        onPress={() => openImage(item)}
        activeOpacity={0.8}
        style={[
          styles.imageContainer,
          {
            marginRight: isLeft ? ITEM_SPACING : 0,
            height: ITEM_WIDTH * heightMultiplier,
          },
        ]}
      >
        <Image source={{ uri: item.uri }} style={styles.image} />
        <LinearGradient
          colors={['transparent', 'rgba(10, 46, 35, 0.8)']}
          style={styles.imageOverlay}
        >
          <Text style={styles.imageTitle}>{item.title}</Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }, [openImage]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>GALERIA</Text>
        <Text style={styles.subtitle}>Odkryj atmosferę Uniesienie</Text>
      </View>

      {/* Category Filter */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          data={GALLERY_CATEGORIES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.filterButton,
                selectedCategory === item && styles.filterButtonActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedCategory === item && styles.filterTextActive,
                ]}
              >
                {item.toUpperCase()}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Gallery Grid */}
      <FlatList
        data={filteredImages}
        numColumns={COLUMN_COUNT}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.galleryContent}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
      />

      {/* Full Screen Image Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="none"
        onRequestClose={closeImage}
      >
        <TouchableOpacity
          style={styles.modalContainer}
          activeOpacity={1}
          onPress={closeImage}
        >
          <Animated.View
            style={[
              styles.modalContent,
              {
                transform: [{ scale: scaleAnim }],
                opacity: scaleAnim,
              },
            ]}
          >
            {selectedImage && (
              <>
                <Image
                  source={{ uri: selectedImage.uri }}
                  style={styles.modalImage}
                  resizeMode="contain"
                />
                <View style={styles.modalInfo}>
                  <Text style={styles.modalTitle}>{selectedImage.title}</Text>
                </View>
              </>
            )}
          </Animated.View>
          
          <TouchableOpacity style={styles.closeButton} onPress={closeImage}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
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
    letterSpacing: 1.5,
  },
  filterTextActive: {
    color: colors.primary.dark,
  },
  galleryContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  columnWrapper: {
    marginBottom: ITEM_SPACING,
  },
  imageContainer: {
    width: ITEM_WIDTH,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.background.glass,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.md,
    paddingTop: spacing.xl,
  },
  imageTitle: {
    ...typography.caption,
    color: colors.text.primary,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(10, 46, 35, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.9,
    maxHeight: height * 0.8,
  },
  modalImage: {
    width: '100%',
    height: height * 0.6,
    borderRadius: borderRadius.lg,
  },
  modalInfo: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  modalTitle: {
    ...typography.h3,
    textAlign: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 30,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background.glass,
    borderWidth: 1,
    borderColor: colors.ui.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: colors.text.primary,
    fontSize: 20,
  },
});

export default GalleryScreen;

