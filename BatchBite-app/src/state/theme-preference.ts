/** The appearance choice (System, Light or Dark) and how it resolves. No React here. */
import type { ColorScheme } from '@/constants/colors';

export type ThemePreference = 'system' | 'light' | 'dark';

export const THEME_PREFERENCES: readonly { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

/** Where the choice is saved. Separate from the business data, so "Reset demo data" keeps it. */
export const THEME_STORAGE_KEY = 'batchbite:theme';

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

/** Resolves a preference against the device setting ("System" follows the device). */
export function resolveScheme(preference: ThemePreference, system: string | null | undefined): ColorScheme {
  if (preference === 'system') return system === 'dark' ? 'dark' : 'light';
  return preference;
}
