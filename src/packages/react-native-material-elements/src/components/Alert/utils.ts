import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { getVariant } from '../../utils';
import { gray } from '../../libraries';
import { IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { GetAlertContainerStylesParams, GetAlertTitleStylesParams } from './Alert.types';

export const getAlertContainerStyles = ({
  colors,
  variant,
  variation,
  colorScheme,
}: GetAlertContainerStylesParams): ViewStyle => {
  const isDark = colorScheme === 'dark';
  const isGhostVariation = variation === 'ghost';

  const variantColor = isGhostVariation ? colors.gray[100] : getVariant({ variant, colors });
  const isOutlinedAlert = variation === 'outlined';

  if (isOutlinedAlert) {
    return {
      borderColor: variantColor,
      borderWidth: 1,
    };
  }

  if (isGhostVariation) {
    return {
      borderColor: isDark ? gray[700] : gray[300],
      borderWidth: 0.8,
      backgroundColor: variantColor,
    };
  }

  return { backgroundColor: variantColor };
};

const usesDarkTitle = ({ variant, variation }: Pick<GetAlertTitleStylesParams, 'variant' | 'variation'>) => {
  if (variant === 'lightGray' || variation === 'outlined') {
    return true;
  }
  return variation === 'ghost' && (variant === 'warning' || variant === 'gray');
};

export const getAlertTitleStyles = ({ variant, variation, colorScheme, colors }: GetAlertTitleStylesParams): TextStyle => {
  if (colorScheme !== 'dark' && usesDarkTitle({ variant, variation })) {
    return { color: gray[800] };
  }

  if (variation === 'outlined') {
    return {};
  }

  if (variation === 'ghost') {
    return variant === 'gray' || variant === 'lightGray' ? {} : { color: getVariant({ variant, colors }) };
  }

  return variant === 'warning' ? { color: gray[900] } : {};
};

const iosFontStyle: TextStyle = iosFontFamily ? { fontFamily: iosFontFamily } : {};

export const getIOSAlertStyles = (colors: IOSColors) => ({
  container: {
    width: 270,
    maxWidth: '100%',
    alignSelf: 'center',
    flexDirection: 'column',
    alignItems: 'stretch',
    padding: 0,
    borderRadius: iosRadius.lg,
    overflow: 'hidden',
    backgroundColor: colors.elevatedBackground,
  } as ViewStyle,
  content: { alignItems: 'center', paddingTop: 20, paddingBottom: 20, paddingHorizontal: 16 } as ViewStyle,
  title: {
    ...iosFontStyle,
    color: colors.label,
    fontSize: iosFont.headline,
    fontWeight: '600',
    textAlign: 'center',
  } as TextStyle,
  subTitle: {
    ...iosFontStyle,
    color: colors.label,
    fontSize: iosFont.footnote,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 4,
  } as TextStyle,
  action: {
    minHeight: 44,
    alignItems: 'stretch',
    justifyContent: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.separator,
  } as ViewStyle,
});
