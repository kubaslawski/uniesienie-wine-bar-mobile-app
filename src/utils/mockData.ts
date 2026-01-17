// Mock data for the Uniesienie Wine Bar App
// In a real app, this would come from an API

import { Wine, GalleryImage, TimeSlot } from '../types';

export const WINES: Wine[] = [
  {
    id: '1',
    name: 'Barolo Riserva',
    region: 'Piemont, Włochy',
    year: 2018,
    type: 'red',
    price: 320,
    description: 'Elegancki, pełny aromat z nutami dojrzałych wiśni, róż, dziegciu i przypraw. Doskonale zbalansowane taniny.',
    imageUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400',
  },
  {
    id: '2',
    name: 'Châteauneuf-du-Pape',
    region: 'Dolina Rodanu, Francja',
    year: 2019,
    type: 'red',
    price: 280,
    description: 'Intensywne aromaty ciemnych owoców, lawendy i ziołowych przypraw z subtelnymi nutami garrigue.',
    imageUrl: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=400',
  },
  {
    id: '3',
    name: 'Sancerre',
    region: 'Dolina Loary, Francja',
    year: 2021,
    type: 'white',
    price: 190,
    description: 'Świeże, mineralne z aromatami cytrusów, zielonego jabłka i delikatnymi nutami krzemieniowego podłoża.',
    imageUrl: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?w=400',
  },
  {
    id: '4',
    name: 'Amarone della Valpolicella',
    region: 'Veneto, Włochy',
    year: 2017,
    type: 'red',
    price: 350,
    description: 'Potężne, bogate aromaty suszonych owoców, czekolady, kawy i egzotycznych przypraw.',
    imageUrl: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400',
  },
  {
    id: '5',
    name: 'Champagne Brut Reserve',
    region: 'Szampania, Francja',
    year: 2020,
    type: 'sparkling',
    price: 240,
    description: 'Delikatne, kremowe bąbelki z aromatami białych kwiatów, cytrusów i świeżego pieczywa.',
    imageUrl: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=400',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: '1',
    uri: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    title: 'Eleganckie wnętrze',
    description: 'Nasze główne pomieszczenie z ciepłym oświetleniem',
    category: 'interior',
  },
  {
    id: '2',
    uri: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
    title: 'Wino czerwone',
    description: 'Starannie dobrane wina z całego świata',
    category: 'wine',
  },
  {
    id: '3',
    uri: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800',
    title: 'Tapas selekcja',
    description: 'Nasze autorskie tapas',
    category: 'food',
  },
  {
    id: '4',
    uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
    title: 'Atmosfera wieczoru',
    description: 'Romantyczna atmosfera przy świecach',
    category: 'interior',
  },
  {
    id: '5',
    uri: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800',
    title: 'Kolekcja win',
    description: 'Ponad 150 etykiet w naszej piwnicy',
    category: 'wine',
  },
  {
    id: '6',
    uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    title: 'Danie dnia',
    description: 'Sezonowe specjały naszego szefa kuchni',
    category: 'food',
  },
  {
    id: '7',
    uri: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800',
    title: 'Degustacja',
    description: 'Wieczór degustacyjny z sommelierem',
    category: 'events',
  },
  {
    id: '8',
    uri: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=800',
    title: 'Wieczór przy winie',
    description: 'Imprezy firmowe i prywatne',
    category: 'events',
  },
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: '1', time: '16:00', available: true },
  { id: '2', time: '17:00', available: true },
  { id: '3', time: '18:00', available: false },
  { id: '4', time: '19:00', available: true },
  { id: '5', time: '20:00', available: true },
  { id: '6', time: '21:00', available: true },
  { id: '7', time: '22:00', available: false },
  { id: '8', time: '23:00', available: true },
];

// Mock API functions - these would connect to real backend in production
export const mockApi = {
  submitReservation: async (reservation: any) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return mock success response
    return {
      success: true,
      reservationId: `RES-${Date.now()}`,
      message: 'Rezerwacja została przyjęta. Potwierdzenie wysłano na email.',
    };
  },
  
  getAvailableSlots: async (date: Date) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock available slots
    return TIME_SLOTS.map(slot => ({
      ...slot,
      available: Math.random() > 0.3, // Randomly make some unavailable
    }));
  },
  
  getWines: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return WINES;
  },
  
  getGalleryImages: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return GALLERY_IMAGES;
  },
};

export default mockApi;

