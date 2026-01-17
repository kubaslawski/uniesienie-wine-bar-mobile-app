import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  ScrollView,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, borderRadius } from '../theme';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

interface TabIconProps {
  name: string;
  focused: boolean;
  color: string;
}

const TabIcon: React.FC<TabIconProps> = ({ name, focused, color }) => {
  const size = 22;
  const strokeWidth = focused ? 2 : 1.5;

  switch (name) {
    case 'Home':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M9 22V12h6v10"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'WineList':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M8 2h8v7a4 4 0 01-4 4v0a4 4 0 01-4-4V2z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M12 13v7M8 22h8"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'Tastings':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle
            cx="12"
            cy="12"
            r="9"
            stroke={color}
            strokeWidth={strokeWidth}
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M12 6v6l4 2"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'Events':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Path
            d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z"
            stroke={color}
            strokeWidth={strokeWidth}
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M3 9h18M9 21V9"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </Svg>
      );
    case 'TableReservation':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect
            x="3"
            y="4"
            width="18"
            height="18"
            rx="2"
            stroke={color}
            strokeWidth={strokeWidth}
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M16 2v4M8 2v4M3 10h18"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle cx="12" cy="16" r="2" fill={color} />
        </Svg>
      );
    case 'Gallery':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2"
            stroke={color}
            strokeWidth={strokeWidth}
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Circle cx="8.5" cy="8.5" r="1.5" fill={color} />
          <Path
            d="M21 15l-5-5L5 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case 'About':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Circle
            cx="12"
            cy="12"
            r="10"
            stroke={color}
            strokeWidth={strokeWidth}
            fill={focused ? color : 'none'}
            fillOpacity={focused ? 0.2 : 0}
          />
          <Path
            d="M12 16v-4M12 8h.01"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    default:
      return null;
  }
};

const TAB_LABELS: Record<string, string> = {
  Home: 'Home',
  WineList: 'Wina',
  Tastings: 'Degustacje',
  Events: 'Eventy',
  TableReservation: 'Stoliki',
  Gallery: 'Galeria',
  About: 'O nas',
};

export const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <LinearGradient
        colors={['rgba(10, 46, 35, 0)', 'rgba(10, 46, 35, 0.95)', 'rgba(10, 46, 35, 1)']}
        style={styles.gradient}
      >
        <View style={styles.tabBarContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabBar}
          >
            {state.routes.map((route, index) => {
              const { options } = descriptors[route.key];
              const label = TAB_LABELS[route.name] || route.name;
              const isFocused = state.index === index;

              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  navigation.navigate(route.name);
                }
              };

              const color = isFocused ? colors.secondary.gold : colors.text.muted;

              return (
                <TouchableOpacity
                  key={route.key}
                  onPress={onPress}
                  style={[styles.tab, isFocused && styles.tabActive]}
                  activeOpacity={0.7}
                >
                  <View style={[styles.iconContainer, isFocused && styles.iconContainerActive]}>
                    <TabIcon name={route.name} focused={isFocused} color={color} />
                  </View>
                  <Text
                    style={[
                      styles.label,
                      { color },
                      isFocused && styles.labelActive,
                    ]}
                    numberOfLines={1}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  gradient: {
    paddingTop: spacing.xl,
  },
  tabBarContainer: {
    marginHorizontal: spacing.sm,
    marginBottom: spacing.sm,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.xxl,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  tab: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minWidth: 60,
  },
  tabActive: {},
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  iconContainerActive: {
    backgroundColor: 'rgba(212, 196, 168, 0.15)',
  },
  label: {
    fontSize: 9,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  labelActive: {
    fontWeight: '600',
  },
});

export default CustomTabBar;
