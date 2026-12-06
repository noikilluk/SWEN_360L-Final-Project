/**
 * BatchBite design tokens, taken from the Phase 1 design document:
 * - #7E00CC purple for the logo, outlines, confirmation buttons, chips and progress bars
 * - #FFFFFF background, #000000 text
 * - #F3F3F3 cells and search bar, #D9D9D9 progress bar track
 * - #EFD87D "Closing soon" labels, #58CA99 "Pickup today" labels
 * - Rethink Sans for all text
 *
 * The dark palette keeps the same purple identity. Every text colour has at
 * least 4.5:1 contrast on the background it is used on, in both palettes.
 * Screens read colours through `useTheme()` or `makeStyles()` in
 * `src/state/theme.tsx`, so they switch when the user changes the appearance.
 */
import '@/global.css';

import { Platform } from 'react-native';

export * from './colors';

/** Rethink Sans faces loaded in the root layout. Android needs one family per weight. */
export const Fonts = {
  regular: 'RethinkSans_400Regular',
  medium: 'RethinkSans_500Medium',
  semibold: 'RethinkSans_600SemiBold',
  bold: 'RethinkSans_700Bold',
  extrabold: 'RethinkSans_800ExtraBold',
  mono: Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, Menlo, monospace' }),
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 24,
  six: 32,
  seven: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

/** Content is centred and capped at phone width on tablets and the web. */
export const MaxContentWidth = 560;

export const Shadow = Platform.select({
  web: { boxShadow: '0 4px 18px rgba(0,0,0,0.08)' },
  default: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
});
