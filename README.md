# 🍷 Uniesienie Wine Bar - Mobile App

Elegancka aplikacja mobilna dla wine baru **Uniesienie** stworzona w React Native z Expo.

![Uniesienie Wine Bar](./assets/icon.png)

## ✨ Funkcje

- **Strona główna** z eleganckim filmem wideo w tle
- **Galeria** ze zdjęciami lokalu, win i potraw
- **Menu** z kartą win, tapas i deserów
- **System rezerwacji** stolików z wyborem daty, godziny i liczby gości
- **Informacje o lokalu** z danymi kontaktowymi i godzinami otwarcia

## 🎨 Design

Aplikacja wykorzystuje kolorystykę inspirowaną logo Uniesienie:

- **Ciemny las** (`#0A2E23`) - główne tło
- **Zieleń butelkowa** (`#0D3B2C`) - karty i akcenty
- **Kremowy** (`#F5F0E8`) - tekst główny
- **Złoty** (`#D4C4A8`) - akcenty i wyróżnienia

## 🚀 Uruchomienie

### Wymagania

- Node.js 18+
- npm lub yarn
- Expo CLI
- Expo Go app na telefonie (dla testowania)

### Instalacja

```bash
# Zainstaluj zależności
npm install

# Uruchom aplikację
npm start
```

### Uruchomienie na urządzeniu

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web
npm run web
```

## 📁 Struktura projektu

```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── GlassButton.tsx    # Elegancki przycisk
│   ├── GlassCard.tsx      # Karta z efektem szkła
│   └── WineGlassIcon.tsx  # Ikony i logo
├── navigation/          # Nawigacja
│   ├── AppNavigator.tsx   # Główny navigator
│   └── TabBar.tsx         # Custom tab bar
├── screens/             # Ekrany aplikacji
│   ├── HomeScreen.tsx     # Strona główna
│   ├── MenuScreen.tsx     # Menu
│   ├── GalleryScreen.tsx  # Galeria
│   ├── ReservationScreen.tsx # Rezerwacje
│   └── AboutScreen.tsx    # O nas
├── theme/               # Style i kolory
│   ├── colors.ts          # Paleta kolorów
│   ├── typography.ts      # Typografia
│   └── spacing.ts         # Odstępy i layout
├── types/               # Definicje TypeScript
└── utils/               # Narzędzia i mock data
```

## 🛠 Technologie

- **React Native** + **Expo SDK 54**
- **TypeScript**
- **React Navigation** - nawigacja
- **Expo AV** - odtwarzanie wideo
- **Expo Linear Gradient** - gradienty
- **Expo Blur** - efekty rozmycia
- **Expo Haptics** - feedback haptyczny
- **React Native SVG** - ikony wektorowe

## 📱 Screenshots

Aplikacja zawiera:

1. **Home** - Hero sekcja z wideo, szybkie akcje, polecane wina
2. **Menu** - Kategoryzowane menu z winami, tapas, serami, deserami
3. **Gallery** - Galeria z filtrami kategorii i fullscreen viewer
4. **Reservation** - Dwu-etapowy formularz rezerwacji
5. **About** - Historia lokalu, kontakt, godziny otwarcia

## 🔧 Konfiguracja Backend

Aktualnie aplikacja używa mock danych w `src/utils/mockData.ts`. 
Aby podłączyć prawdziwy backend:

1. Zaktualizuj funkcje w `mockApi` na wywołania API
2. Dodaj konfigurację środowiska w `app.json`
3. Zaimplementuj autentykację jeśli wymagana

## 📄 Licencja

© 2024 Uniesienie Wine Bar. Wszystkie prawa zastrzeżone.

---

Stworzone z ❤️ i 🍷

