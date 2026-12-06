import { StyleSheet, View } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { themed, useTheme } from '@/state/theme';

import { AppText } from './text';

export type BadgeTone = 'warning' | 'success' | 'neutral' | 'danger' | 'primary' | 'info' | 'dark';

const TONES = themed((c): Record<BadgeTone, { background: string; text: string }> => ({
  warning: { background: c.warning, text: c.warningText },
  success: { background: c.success, text: c.successText },
  neutral: { background: c.surfaceStrong, text: c.textSecondary },
  danger: { background: c.dangerSoft, text: c.danger },
  primary: { background: c.primarySoft, text: c.primaryText },
  info: { background: c.info, text: c.infoText },
  dark: { background: c.neutralStrong, text: c.inverse },
}));

/** Small status label such as "Closing soon" (yellow) or "Pickup today" (green). */
export function Badge({ label, tone = 'neutral' }: { label: string; tone?: BadgeTone }) {
  const { scheme } = useTheme();
  const toneColors = TONES[scheme][tone];
  return (
    <View style={[styles.badge, { backgroundColor: toneColors.background }]}>
      <AppText variant="small" style={{ color: toneColors.text }} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.two + 2,
    paddingVertical: Spacing.half,
  },
});
