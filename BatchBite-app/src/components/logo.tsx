import { View } from 'react-native';

import { Fonts, Radius } from '@/constants/theme';
import { makeStyles } from '@/state/theme';

import { AppText } from './ui/text';

/** The BatchBite wordmark: white text on a purple rounded block. */
export function Logo({ size = 'large' }: { size?: 'large' | 'small' }) {
  const styles = useStyles();
  const large = size === 'large';
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel="BatchBite"
      style={[styles.block, large ? styles.large : styles.small]}>
      <AppText style={[styles.text, { fontSize: large ? 40 : 20, lineHeight: large ? 48 : 26 }]} color="inverse">
        BatchBite
      </AppText>
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  block: { backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' },
  large: { borderRadius: Radius.xl, paddingVertical: 22, alignSelf: 'stretch' },
  small: { borderRadius: Radius.md, paddingHorizontal: 14, paddingVertical: 6, alignSelf: 'flex-start' },
  text: { fontFamily: Fonts.medium },
}));
