/**
 * Light and dark appearance.
 *
 * The user picks "System", "Light" or "Dark" (on the log in screen or in
 * Profile / Settings). The choice is a device preference, not business data, so
 * it is stored under its own key and survives logging out and "Reset demo data".
 *
 * Screens get colours in two ways:
 * - `useTheme().colors` for colours used directly in JSX, and
 * - `makeStyles((c) => ({ ... }))` for style sheets. Both palettes are built once
 *   when the module loads, and the hook returns the one for the current scheme.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SystemUI from 'expo-system-ui';
import { createContext, use, useCallback, useEffect, useState, type ReactNode } from 'react';
import { Platform, StyleSheet, useColorScheme } from 'react-native';

import { DarkColors, LightColors, Palettes, type ColorScheme, type Palette } from '@/constants/colors';

import { isThemePreference, resolveScheme, THEME_STORAGE_KEY, type ThemePreference } from './theme-preference';

export { THEME_PREFERENCES, type ThemePreference } from './theme-preference';

export interface ThemeValue {
  /** What the user chose. */
  preference: ThemePreference;
  /** What is shown now ("system" resolved to light or dark). */
  scheme: ColorScheme;
  colors: Palette;
  setPreference: (preference: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

/**
 * Loads the saved appearance before rendering children, so the first screen is
 * drawn in the right colours. Storage errors fall back to "System".
 */
export function AppThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [preference, setPreferenceState] = useState<ThemePreference | null>(null);

  useEffect(() => {
    let cancelled = false;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        if (!cancelled) setPreferenceState(isThemePreference(saved) ? saved : 'system');
      })
      .catch(() => {
        if (!cancelled) setPreferenceState('system');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    // Saving the choice is best effort: the app still switches if storage fails.
    AsyncStorage.setItem(THEME_STORAGE_KEY, next).catch(() => undefined);
  }, []);

  const scheme = resolveScheme(preference ?? 'system', system);
  const colors = Palettes[scheme];

  // Match the area behind the app (Android/iOS root view, web page) to the theme.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => undefined);
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.style.colorScheme = scheme;
      document.body.style.backgroundColor = colors.background;
    }
  }, [scheme, colors.background]);

  if (preference === null) return null;

  return (
    <ThemeContext value={{ preference, scheme, colors, setPreference }}>{children}</ThemeContext>
  );
}

/** Current appearance. Outside the provider (for example in tests) it is the light theme. */
export function useTheme(): ThemeValue {
  return use(ThemeContext) ?? FALLBACK;
}

const FALLBACK: ThemeValue = {
  preference: 'light',
  scheme: 'light',
  colors: LightColors,
  setPreference: () => undefined,
};

/** Builds a value for each palette once, for example a table of button colours. */
export function themed<T>(factory: (colors: Palette) => T): Record<ColorScheme, T> {
  return { light: factory(LightColors), dark: factory(DarkColors) };
}

/**
 * Theme-aware `StyleSheet.create`. Use at module level:
 *
 *   const useStyles = makeStyles((c) => ({ box: { backgroundColor: c.surface } }));
 *   function Box() { const styles = useStyles(); ... }
 */
export function makeStyles<S extends StyleDefinitions>(factory: (colors: Palette) => S): () => Readonly<S> {
  const sheets = themed((colors) => StyleSheet.create(factory(colors)));
  return function useStyles() {
    return sheets[useTheme().scheme];
  };
}

/** Whatever `StyleSheet.create` accepts (its type name differs between React Native versions). */
type StyleDefinitions = Parameters<typeof StyleSheet.create>[0];
