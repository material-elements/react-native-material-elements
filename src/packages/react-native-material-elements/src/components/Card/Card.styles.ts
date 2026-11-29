import { StyleSheet, ViewStyle } from 'react-native';
import { getIOSShadow, IOSColors, iosRadius } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { CardVariations } from './Card.types';

export const cardVariation = (variation: CardVariations, colors: Theme) => {
  const styles: ViewStyle = {};
  if (variation === 'outlined') {
    styles.borderColor = colors.gray[500];
    styles.borderWidth = 0.5;
    styles.borderRadius = 5;
  }

  return styles;
};

export const cardIOSStyles = (colors: IOSColors, variation?: CardVariations): ViewStyle => {
  const baseStyles: ViewStyle = {
    backgroundColor: colors.elevatedBackground,
    borderRadius: iosRadius.lg,
  };

  if (variation === 'outlined') {
    return { ...baseStyles, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.separator, ...getIOSShadow('none') };
  }

  return { ...baseStyles, ...getIOSShadow('md') };
};

export const cardHeaderIOSStyles: ViewStyle = { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 };

export const cardContentIOSStyles: ViewStyle = { padding: 16 };

export const cardActionIOSStyles: ViewStyle = {
  minHeight: 44,
  paddingHorizontal: 12,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: iosRadius.md,
};
