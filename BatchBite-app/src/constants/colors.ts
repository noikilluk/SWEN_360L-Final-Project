/**
 * BatchBite colour palettes (light and dark). Kept free of React and platform
 * imports so tests can check them, for example their contrast.
 *
 * Light colours come from the Phase 1 design document. The dark palette keeps
 * the same purple identity; every text colour has at least 4.5:1 contrast on
 * the background it is used on (checked in src/constants/__tests__).
 */
export const LightColors = {
  /** Filled purple: buttons, selected chips, progress bars. White text sits on it. */
  primary: '#7E00CC',
  primaryPressed: '#6200A0',
  primarySoft: '#F4E8FC',
  primarySoftPressed: '#EAD5F8',
  primaryMuted: '#C9A3E6',
  primaryBorder: '#E3CCF5',
  /** Purple used for text and icons on the page background. */
  primaryText: '#7E00CC',
  background: '#FFFFFF',
  surface: '#F3F3F3',
  surfaceStrong: '#E9E9EC',
  surfaceMuted: '#F7F7F8',
  track: '#D9D9D9',
  border: '#E2E2E6',
  text: '#000000',
  textSecondary: '#55555F',
  textMuted: '#6B6B75',
  /** Text and icons on filled colours (purple buttons, toasts). White in both palettes. */
  inverse: '#FFFFFF',
  warning: '#EFD87D',
  warningSoft: '#FBF4D8',
  warningText: '#4D3D00',
  success: '#58CA99',
  successSoft: '#E3F6EC',
  successBorder: '#B9E8D0',
  successText: '#0B4A2F',
  successStrong: '#1F7A52',
  danger: '#C62E2E',
  dangerSoft: '#FCEBEB',
  dangerBorder: '#F2C4C4',
  dangerStrong: '#C62E2E',
  info: '#E6EEFB',
  infoBorder: '#C9D9F5',
  infoText: '#1F4A87',
  neutralStrong: '#2A2A30',
  overlay: 'rgba(0,0,0,0.45)',
};

export type Palette = Record<keyof typeof LightColors, string>;
export type ColorName = keyof Palette;

export const DarkColors: Palette = {
  primary: '#8C2DE0',
  primaryPressed: '#7420BD',
  primarySoft: '#2A1A3D',
  primarySoftPressed: '#382352',
  primaryMuted: '#6E4D96',
  primaryBorder: '#4A2F6B',
  primaryText: '#C9A0FF',
  background: '#111114',
  surface: '#1C1C22',
  surfaceStrong: '#2A2A32',
  surfaceMuted: '#17171C',
  track: '#3A3A44',
  border: '#2E2E37',
  text: '#F3F3F6',
  textSecondary: '#B6B6C2',
  textMuted: '#8E8E9A',
  inverse: '#FFFFFF',
  warning: '#5E4A10',
  warningSoft: '#2A2413',
  warningText: '#F2DA85',
  success: '#1E5E43',
  successSoft: '#13291F',
  successBorder: '#24503C',
  successText: '#8FE0BC',
  successStrong: '#1F7A52',
  danger: '#FF8A80',
  dangerSoft: '#3A1A1C',
  dangerBorder: '#5C2A2D',
  dangerStrong: '#B3261E',
  info: '#1A2638',
  infoBorder: '#2C4466',
  infoText: '#A9C8F5',
  neutralStrong: '#3A3A44',
  overlay: 'rgba(0,0,0,0.65)',
};

export type ColorScheme = 'light' | 'dark';

export const Palettes: Record<ColorScheme, Palette> = { light: LightColors, dark: DarkColors };
