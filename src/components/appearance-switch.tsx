import { Pressable, View } from 'react-native';

import { Fonts, Radius, Spacing } from '@/constants/theme';
import { makeStyles, THEME_PREFERENCES, useTheme, type ThemePreference } from '@/state/theme';

import { Icon, type IconName } from './ui/icon';
import { AppText } from './ui/text';

const ICONS: Record<ThemePreference, IconName> = { system: 'contrast', light: 'sun', dark: 'moon' };

/**
 * System / Light / Dark segmented control. The choice applies straight away and
 * is remembered on this device (see `src/state/theme.tsx`).
 */
export function AppearanceSwitch({ compact }: { compact?: boolean }) {
  const styles = useStyles();
  const { preference, setPreference, colors } = useTheme();
  return (
    <View style={[styles.track, compact && styles.trackCompact]} accessibilityRole="radiogroup" accessibilityLabel="Appearance">
      {THEME_PREFERENCES.map(({ value, label }) => {
        const selected = preference === value;
        return (
          <Pressable
            key={value}
            testID={`appearance-${value}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            aria-checked={selected}
            accessibilityLabel={`${label} appearance`}
            onPress={() => setPreference(value)}
            style={({ pressed }) => [styles.segment, compact && styles.segmentCompact, selected && styles.selected, pressed && !selected && styles.pressed]}>
            <Icon name={ICONS[value]} size={compact ? 16 : 18} color={selected ? colors.inverse : colors.textSecondary} />
            <AppText variant="label" style={[styles.label, { color: selected ? colors.inverse : colors.text }]}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  track: {
    flexDirection: 'row',
    backgroundColor: c.surface,
    borderRadius: Radius.md,
    padding: Spacing.one,
    gap: Spacing.one,
  },
  trackCompact: { alignSelf: 'center' },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    minHeight: 44,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.three,
  },
  // Size to the label instead of sharing the width equally.
  segmentCompact: { flexGrow: 0, flexShrink: 0, flexBasis: 'auto', minHeight: 36 },
  selected: { backgroundColor: c.primary },
  pressed: { backgroundColor: c.surfaceStrong },
  label: { fontFamily: Fonts.semibold },
}));
