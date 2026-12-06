import { Image } from 'expo-image';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Radius } from '@/constants/theme';
import type { Product } from '@/domain/types';
import { makeStyles, useTheme } from '@/state/theme';

import { AppText } from './ui/text';

/** Soft background colours so placeholder emojis look intentional (deeper tones in dark mode). */
const TINTS = {
  light: ['#F6EAFD', '#FFF3DC', '#E7F7EF', '#FDE9EC', '#E8F0FC'],
  dark: ['#33204A', '#3A301C', '#1C3529', '#3D2128', '#1E2B40'],
};

function tintFor(id: string, scheme: keyof typeof TINTS) {
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return TINTS[scheme][hash % TINTS[scheme].length];
}

/** Product photo, or the product's emoji on a tinted tile when there is no photo. */
export function ProductImage({
  product,
  size,
  style,
  dimmed,
}: {
  product: Pick<Product, 'id' | 'name' | 'emoji' | 'photoUri'>;
  /** Square size in points. Leave out to fill the parent width (4:3). */
  size?: number;
  style?: StyleProp<ViewStyle>;
  dimmed?: boolean;
}) {
  const styles = useStyles();
  const { scheme } = useTheme();
  const box: StyleProp<ViewStyle> = size ? { width: size, height: size } : styles.fill;
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`Photo of ${product.name}`}
      style={[styles.base, box, { backgroundColor: tintFor(product.id, scheme) }, dimmed && styles.dimmed, style]}>
      {product.photoUri ? (
        <Image source={{ uri: product.photoUri }} style={StyleSheet.absoluteFill} contentFit="cover" transition={150} />
      ) : (
        <AppText style={{ fontSize: size ? size * 0.5 : 84, lineHeight: size ? size * 0.62 : 100 }}>{product.emoji}</AppText>
      )}
    </View>
  );
}

const useStyles = makeStyles((c) => ({
  base: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: c.border,
  },
  fill: { width: '100%', aspectRatio: 4 / 3 },
  dimmed: { opacity: 0.45 },
}));
