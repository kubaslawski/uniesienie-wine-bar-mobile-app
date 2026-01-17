import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme';
import { MainTabParamList, RootStackParamList } from '../types';
import {
  HomeScreen,
  GalleryScreen,
  AboutScreen,
  TastingsScreen,
  EventsScreen,
  TableReservationScreen,
  WineListScreen,
} from '../screens';
import { CustomTabBar } from './TabBar';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="WineList"
        component={WineListScreen}
        options={{ tabBarLabel: 'Wina' }}
      />
      <Tab.Screen
        name="Tastings"
        component={TastingsScreen}
        options={{ tabBarLabel: 'Degustacje' }}
      />
      <Tab.Screen
        name="Events"
        component={EventsScreen}
        options={{ tabBarLabel: 'Eventy' }}
      />
      <Tab.Screen
        name="TableReservation"
        component={TableReservationScreen}
        options={{ tabBarLabel: 'Stoliki' }}
      />
      <Tab.Screen
        name="Gallery"
        component={GalleryScreen}
        options={{ tabBarLabel: 'Galeria' }}
      />
      <Tab.Screen
        name="About"
        component={AboutScreen}
        options={{ tabBarLabel: 'O nas' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: colors.secondary.gold,
          background: colors.primary.dark,
          card: colors.background.card,
          text: colors.text.primary,
          border: colors.ui.border,
          notification: colors.secondary.gold,
        },
        fonts: {
          regular: {
            fontFamily: 'System',
            fontWeight: '400' as const,
          },
          medium: {
            fontFamily: 'System',
            fontWeight: '500' as const,
          },
          bold: {
            fontFamily: 'System',
            fontWeight: '700' as const,
          },
          heavy: {
            fontFamily: 'System',
            fontWeight: '800' as const,
          },
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
