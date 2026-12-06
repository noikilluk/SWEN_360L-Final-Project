import type { BottomTabNavigationOptions } from 'expo-router/tabs';
import type { ColorValue } from 'react-native';

import { Fonts } from '@/constants/theme';
import { themed, useTheme } from '@/state/theme';

import { Icon, type IconName } from './ui/icon';

/** Shared look for every role's bottom tab bar (matches the Home wireframe), per theme. */
const TAB_OPTIONS = themed(
  (c): BottomTabNavigationOptions => ({
    headerShown: false,
    tabBarActiveTintColor: c.primaryText,
    tabBarInactiveTintColor: c.textMuted,
    tabBarStyle: { backgroundColor: c.background, borderTopColor: c.border },
    tabBarLabelStyle: { fontFamily: Fonts.medium, fontSize: 11 },
    tabBarBadgeStyle: { backgroundColor: c.primary, color: c.inverse, fontFamily: Fonts.semibold, fontSize: 10 },
    sceneStyle: { backgroundColor: c.background },
  }),
);

export function useTabScreenOptions(): BottomTabNavigationOptions {
  return TAB_OPTIONS[useTheme().scheme];
}

export function tabIcon(name: IconName) {
  const TabIcon = ({ color }: { color: ColorValue }) => <Icon name={name} size={24} color={color} />;
  return TabIcon;
}
