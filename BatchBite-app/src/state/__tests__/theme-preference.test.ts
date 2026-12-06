import { isThemePreference, resolveScheme } from '@/state/theme-preference';

describe('appearance setting', () => {
  it('follows the device when set to System', () => {
    expect(resolveScheme('system', 'dark')).toBe('dark');
    expect(resolveScheme('system', 'light')).toBe('light');
    // Devices that report nothing (or "unspecified") get the light theme.
    expect(resolveScheme('system', null)).toBe('light');
    expect(resolveScheme('system', 'unspecified')).toBe('light');
  });

  it('ignores the device when Light or Dark is chosen', () => {
    expect(resolveScheme('light', 'dark')).toBe('light');
    expect(resolveScheme('dark', 'light')).toBe('dark');
  });

  it('only accepts known saved values', () => {
    expect(isThemePreference('dark')).toBe(true);
    expect(isThemePreference('purple')).toBe(false);
    expect(isThemePreference(null)).toBe(false);
  });
});
