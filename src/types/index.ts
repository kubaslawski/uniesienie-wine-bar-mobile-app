// Type definitions for Uniesienie Wine Bar App

export interface Wine {
  id: string;
  name: string;
  region: string;
  year: number;
  type: 'red' | 'white' | 'rose' | 'sparkling';
  price: number;
  description: string;
  imageUrl: string;
}

export interface GalleryImage {
  id: string;
  uri: string;
  title?: string;
  description?: string;
  category: 'interior' | 'wine' | 'food' | 'events';
}

export interface Reservation {
  id?: string;
  name: string;
  email: string;
  phone: string;
  date: Date;
  time: string;
  guests: number;
  specialRequests?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

export type RootStackParamList = {
  Main: undefined;
  WineDetail: { wine: Wine };
  GalleryViewer: { images: GalleryImage[]; initialIndex: number };
  ReservationConfirmation: { reservation: Reservation };
};

export type MainTabParamList = {
  Home: undefined;
  WineList: undefined;
  Tastings: undefined;
  Events: undefined;
  TableReservation: undefined;
  Gallery: undefined;
  About: undefined;
};
