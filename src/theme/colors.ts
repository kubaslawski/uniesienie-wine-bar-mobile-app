// Uniesienie Wine Bar - Color Theme
// Based on the elegant logo with deep forest green and cream tones

export const colors = {
  // Primary colors - extracted from logo
  primary: {
    dark: '#0A2E23',      // Deep forest green (background)
    main: '#0D3B2C',      // Main green
    light: '#1A4D3E',     // Lighter green for accents
    accent: '#2D5F4E',    // Even lighter for hover states
  },
  
  // Secondary colors - cream/off-white tones
  secondary: {
    cream: '#F5F0E8',     // Main cream color
    offWhite: '#EDE8DE',  // Slightly darker cream
    gold: '#D4C4A8',      // Gold accent
    champagne: '#E8DFD0', // Champagne tone
  },
  
  // Text colors
  text: {
    primary: '#F5F0E8',   // Cream text on dark backgrounds
    secondary: '#D4C4A8', // Gold/muted text
    dark: '#0A2E23',      // Dark text on light backgrounds
    muted: 'rgba(245, 240, 232, 0.7)',
  },
  
  // Functional colors
  background: {
    dark: '#0A2E23',
    card: 'rgba(13, 59, 44, 0.9)',
    overlay: 'rgba(10, 46, 35, 0.85)',
    glass: 'rgba(245, 240, 232, 0.08)',
  },
  
  // UI colors
  ui: {
    border: 'rgba(245, 240, 232, 0.2)',
    borderLight: 'rgba(245, 240, 232, 0.1)',
    divider: 'rgba(212, 196, 168, 0.3)',
    success: '#4A7C59',
    error: '#8B3A3A',
  },
  
  // Gradient presets
  gradients: {
    main: ['#0A2E23', '#0D3B2C', '#1A4D3E'],
    overlay: ['rgba(10, 46, 35, 0.95)', 'rgba(10, 46, 35, 0.7)', 'transparent'],
    gold: ['#D4C4A8', '#C4B498', '#B4A488'],
  },
};

export default colors;

