import { Pressable } from 'react-native';

import { Fonts, Radius, Spacing } from '@/constants/theme';
import { makeStyles } from '@/state/theme';

import { AppText } from './text';

export interface ChipProps {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  /** Smaller text under the label, for example "3 left". */
  detail?: string;
  testID?: string;
}

/** Selectable chip used for filters, product options and pickup slots. */
export function Chip({ label, selected, disabled, onPress, detail, testID }: ChipProps) {
  const styles = useStyles();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected, disabled: !!disabled }}
      accessibilityLabel={detail ? `${label}, ${detail}` : label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        pressed && !selected && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <AppText
        variant="label"
        style={[styles.label, selected && styles.selectedLabel]}
        numberOfLines={1}>
        {label}
        {detail ? <AppText variant="small" color={selected ? 'inverse' : 'textSecondary'}>{`  |  ${detail}`}</AppText> : null}
      </AppText>
    </Pressable>
  );
}

const useStyles = makeStyles((c) => ({
  chip: {
    borderWidth: 1.2,
    borderColor: c.primary,
    borderRadius: Radius.sm,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    backgroundColor: c.background,
    minHeight: 38,
    justifyContent: 'center',
  },
  selected: { backgroundColor: c.primary },
  pressed: { backgroundColor: c.primarySoft },
  disabled: { opacity: 0.4, borderColor: c.track },
  label: { fontFamily: Fonts.semibold },
  selectedLabel: { color: c.inverse },
}));
