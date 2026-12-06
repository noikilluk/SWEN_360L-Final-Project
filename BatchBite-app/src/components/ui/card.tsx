import { Pressable, StyleSheet, View, type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { makeStyles } from '@/state/theme';

type CardProps = ViewProps & {
  /** `surface` is the grey cell from the wireframes; `outline` is white with a border. */
  tone?: 'surface' | 'outline' | 'primary' | 'warning' | 'danger' | 'success';
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function Card({ tone = 'surface', onPress, style, children, accessibilityLabel, ...rest }: CardProps) {
  const toneStyle = useToneStyles()[tone];
  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        style={({ pressed }) => [styles.card, toneStyle, pressed && styles.pressed, style]}
        {...rest}>
        {children}
      </Pressable>
    );
  }
  return (
    <View style={[styles.card, toneStyle, style]} accessibilityLabel={accessibilityLabel} {...rest}>
      {children}
    </View>
  );
}

const useToneStyles = makeStyles((c) => ({
  surface: { backgroundColor: c.surface },
  outline: { backgroundColor: c.background, borderWidth: 1, borderColor: c.border },
  primary: { backgroundColor: c.primarySoft },
  warning: { backgroundColor: c.warningSoft, borderWidth: 1, borderColor: c.warning },
  danger: { backgroundColor: c.dangerSoft },
  success: { backgroundColor: c.successSoft },
}));

const styles = StyleSheet.create({
  card: { borderRadius: Radius.lg, padding: Spacing.four, gap: Spacing.two },
  pressed: { opacity: 0.85 },
});
