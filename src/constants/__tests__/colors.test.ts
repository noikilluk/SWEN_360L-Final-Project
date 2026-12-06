import { DarkColors, LightColors, type ColorName, type Palette } from '@/constants/colors';

/** WCAG relative luminance and contrast ratio. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Text colour → the backgrounds it is drawn on in the app. */
const TEXT_PAIRS: [ColorName, ColorName][] = [
  ['text', 'background'],
  ['text', 'surface'],
  ['textSecondary', 'background'],
  ['textSecondary', 'surface'],
  ['textMuted', 'background'],
  ['textMuted', 'surface'],
  ['primaryText', 'background'],
  ['primaryText', 'surface'],
  ['primaryText', 'primarySoft'],
  ['inverse', 'primary'],
  ['inverse', 'neutralStrong'],
  ['inverse', 'successStrong'],
  ['inverse', 'dangerStrong'],
  ['warningText', 'warning'],
  ['warningText', 'warningSoft'],
  ['successText', 'success'],
  ['successText', 'successSoft'],
  ['danger', 'background'],
  ['danger', 'dangerSoft'],
  ['infoText', 'info'],
  ['textSecondary', 'surfaceStrong'],
];

describe.each([
  ['light', LightColors],
  ['dark', DarkColors],
] as [string, Palette][])('%s palette', (_name, palette) => {
  it.each(TEXT_PAIRS)('%s on %s is readable (at least 4.5:1)', (text, background) => {
    expect(contrast(palette[text], palette[background])).toBeGreaterThanOrEqual(4.5);
  });

  it('purple buttons stand out from the page (at least 3:1)', () => {
    expect(contrast(palette.primary, palette.background)).toBeGreaterThanOrEqual(3);
  });

  it('defines every colour the light palette defines', () => {
    expect(Object.keys(palette).sort()).toEqual(Object.keys(LightColors).sort());
  });
});
