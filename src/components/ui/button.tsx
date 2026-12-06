import { ActivityIndicator, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Fonts, Radius, Spacing } from '@/constants/theme';
import { themed, useTheme } from '@/state/theme';

import { Icon, type IconName } from './icon';
import { AppText } from './text';

type Variant = 'primary' | 'outline' | 'ghost' | 'danger' | 'soft';

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  size?: 'md' | 'sm';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
  testID?: string;
}

/**
 * Buttons follow the wireframes: purple outline on white for most actions and
 * a filled purple button for the main confirmation on a screen.
 */
export function Button({
  title,
  onPress,
  variant = 'outline',
  size = 'md',
  icon,
  disabled,
  loading,
  style,
  accessibilityHint,
  testID,
}: ButtonProps) {
  const { scheme } = useTheme();
  const inactive = disabled || loading;
  const palette = PALETTES[scheme][variant];
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        size === 'sm' ? styles.small : styles.medium,
        { backgroundColor: pressed ? palette.pressed : palette.background, borderColor: palette.border },
        inactive && styles.disabled,
        style,
      ]}>
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={palette.text} />
        ) : icon ? (
          <Icon name={icon} size={size === 'sm' ? 16 : 18} color={palette.text} />
        ) : null}
        <AppText
          variant={size === 'sm' ? 'label' : 'bodyStrong'}
          style={[{ color: palette.text }, styles.label]}
          numberOfLines={1}>
          {title}
        </AppText>
      </View>
    </Pressable>
  );
}

const PALETTES = themed((c): Record<Variant, { background: string; pressed: string; border: string; text: string }> => ({
  primary: { background: c.primary, pressed: c.primaryPressed, border: c.primary, text: c.inverse },
  outline: { background: c.background, pressed: c.primarySoft, border: c.primary, text: c.text },
  soft: { background: c.primarySoft, pressed: c.primarySoftPressed, border: c.primarySoft, text: c.primaryText },
  ghost: { background: 'transparent', pressed: c.surface, border: 'transparent', text: c.primaryText },
  danger: { background: c.background, pressed: c.dangerSoft, border: c.danger, text: c.danger },
}));

const styles = StyleSheet.create({
  base: {
    borderWidth: 1.5,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  medium: { minHeight: 50, paddingHorizontal: Spacing.four },
  small: { minHeight: 38, paddingHorizontal: Spacing.three, borderRadius: Radius.sm },
  content: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  label: { fontFamily: Fonts.semibold },
  disabled: { opacity: 0.4 },
});
