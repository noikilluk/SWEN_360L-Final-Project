import {
  RethinkSans_400Regular,
  RethinkSans_500Medium,
  RethinkSans_600SemiBold,
  RethinkSans_700Bold,
  RethinkSans_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/rethink-sans';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { FeedbackProvider } from '@/components/ui/feedback';
import { AppProvider, useCurrentUser } from '@/state/app-provider';
import { DarkColors, LightColors, type Palette } from '@/constants/theme';
import { AppThemeProvider, useTheme } from '@/state/theme';
import { useNotificationBridge } from '@/state/use-notification-bridge';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

/** React Navigation's colours (screen backgrounds during transitions), per theme. */
function navigationTheme(base: typeof DefaultTheme, c: Palette): typeof DefaultTheme {
  return {
    ...base,
    colors: { ...base.colors, primary: c.primaryText, background: c.background, card: c.background, text: c.text, border: c.border },
  };
}

const NAVIGATION_THEMES = {
  light: navigationTheme(DefaultTheme, LightColors),
  dark: navigationTheme(DarkTheme, DarkColors),
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    RethinkSans_400Regular,
    RethinkSans_500Medium,
    RethinkSans_600SemiBold,
    RethinkSans_700Bold,
    RethinkSans_800ExtraBold,
  });

  if (!fontsLoaded && !fontError) return null;

  return (
    <AppThemeProvider>
      <ThemedRoot />
    </AppThemeProvider>
  );
}

/** Everything below the theme provider, drawn in the user's chosen appearance. */
function ThemedRoot() {
  const { scheme } = useTheme();

  // Rendered only once fonts and the saved appearance are loaded, so the splash
  // screen never gives way to a flash of the wrong colours.
  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined);
  }, []);

  return (
    <ThemeProvider value={NAVIGATION_THEMES[scheme]}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <FeedbackProvider>
        <AppProvider>
          <RootNavigator />
        </AppProvider>
      </FeedbackProvider>
    </ThemeProvider>
  );
}

/**
 * Role based navigation (FR-01). Each group of screens is only registered for
 * the roles allowed to use it, so typing a URL for another role's screen
 * redirects back to the start instead of opening it.
 */
function RootNavigator() {
  const { colors } = useTheme();
  const user = useCurrentUser();
  const role = user?.role;
  const isStaff = role === 'owner' || role === 'kitchen';
  useNotificationBridge(user?.id ?? null);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" />

      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={!!user}>
        <Stack.Screen name="notifications" />
        <Stack.Screen name="account/password" />
        <Stack.Screen name="order/[id]" />

        <Stack.Protected guard={role === 'customer'}>
          <Stack.Screen name="customer" />
          <Stack.Screen name="batch/[id]" />
          <Stack.Screen name="order/change/[id]" />
        </Stack.Protected>

        <Stack.Protected guard={role === 'owner'}>
          <Stack.Screen name="owner" />
          <Stack.Screen name="manage/product/[id]" />
          <Stack.Screen name="manage/batch/form" />
          <Stack.Screen name="manage/ingredients" />
          <Stack.Screen name="manage/slots" />
          <Stack.Screen name="manage/requests" />
          <Stack.Screen name="manage/tasks" />
        </Stack.Protected>

        <Stack.Protected guard={isStaff}>
          <Stack.Screen name="manage/board" />
          <Stack.Screen name="manage/scan" />
          <Stack.Screen name="manage/batch/[id]" />
        </Stack.Protected>

        <Stack.Protected guard={role === 'kitchen'}>
          <Stack.Screen name="kitchen" />
        </Stack.Protected>

        <Stack.Protected guard={role === 'admin'}>
          <Stack.Screen name="admin" />
          <Stack.Screen name="manage/user/[id]" />
        </Stack.Protected>
      </Stack.Protected>
    </Stack>
  );
}
