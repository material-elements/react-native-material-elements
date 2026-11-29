import { ColorValue, TextStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, iosFont, iosFontFamily, red, secondary } from '../../libraries';
import { generateElementStyles, gutter } from '../../utils';
import { TextStylesArgs, TextVariation } from './Text.types';

type IOSTypography = { size: keyof typeof iosFont; weight: TextStyle['fontWeight']; lineHeight: number };

// Apple HIG type scale mapped on the text variations
const iosTypography: Record<TextVariation, IOSTypography> = {
  h1: { size: 'title1', weight: '700', lineHeight: 34 },
  h2: { size: 'title2', weight: '700', lineHeight: 28 },
  h3: { size: 'title3', weight: '600', lineHeight: 25 },
  h4: { size: 'headline', weight: '600', lineHeight: 22 },
  h5: { size: 'subhead', weight: '400', lineHeight: 20 },
  h6: { size: 'footnote', weight: '400', lineHeight: 18 },
  body1: { size: 'body', weight: '400', lineHeight: 22 },
  body2: { size: 'callout', weight: '400', lineHeight: 21 },
  caption: { size: 'caption1', weight: '400', lineHeight: 16 },
};

const generateIOSTextStyles = ({
  variation,
  gutterBottom,
  isActive,
  activeColor,
  disabled,
  error,
  errorColor,
  mode,
  sx,
  color,
  gutterBottomSpace,
  themeComponentConfig,
  iosColors,
}: TextStylesArgs): TextStyle => {
  const labelColor = mode === 'light' ? iosColors?.white : mode === 'dark' ? iosColors?.black : iosColors?.label;
  const typography = variation ? iosTypography[variation] : undefined;
  const textColor = color ?? themeComponentConfig?.color ?? (variation === 'caption' ? iosColors?.secondaryLabel : labelColor);

  return {
    ...(iosFontFamily && { fontFamily: iosFontFamily }),
    ...(textColor && { color: textColor }),
    ...(typography && {
      fontSize: (variation && themeComponentConfig?.[variation]?.fontSize) ?? iosFont[typography.size],
      fontWeight: typography.weight,
      lineHeight: typography.lineHeight,
    }),
    ...(gutterBottom && gutter('marginBottom', gutterBottomSpace)),
    ...(isActive && { color: activeColor ?? themeComponentConfig?.activeColor ?? iosColors?.blue }),
    ...(disabled && { opacity: IOS_DISABLED_OPACITY }),
    ...(error && { color: errorColor ?? themeComponentConfig?.errorColor ?? iosColors?.red }),
    ...(sx && generateElementStyles(sx)),
  };
};

export const generateTextStyles = (args: TextStylesArgs): TextStyle => {
  if (args.design === 'ios') {
    return generateIOSTextStyles(args);
  }
  return generateMaterialTextStyles(args);
};

const generateMaterialTextStyles = ({
  variation,
  gutterBottom,
  isActive,
  activeColor,
  disabled,
  error,
  errorColor,
  mode: textThemeMode,
  sx,
  color,
  gutterBottomSpace,
  themeComponentConfig,
  themeFonts,
  themeMode,
}: TextStylesArgs): TextStyle => {
  if (!themeFonts) {
    throw new Error('Theme font configuration is not available now please first configure the theme fonts.');
  }

  let baseColor: ColorValue | undefined;

  if (themeComponentConfig?.color) {
    baseColor = themeComponentConfig.color;
  } else if (textThemeMode === 'light' || (!textThemeMode && themeMode === 'dark')) {
    baseColor = 'white';
  } else if (textThemeMode === 'dark') {
    baseColor = 'black';
  }

  const textColor = color ?? baseColor;

  let fontSize: number;

  switch (variation) {
    case 'body1':
      fontSize = themeComponentConfig?.body1?.fontSize ?? themeFonts['text-2xl'];
      break;
    case 'body2':
      fontSize = themeComponentConfig?.body2?.fontSize ?? themeFonts['text-3xl'];
      break;
    case 'caption':
      fontSize = themeComponentConfig?.caption?.fontSize ?? themeFonts['text-sm'];
      break;
    case 'h1':
      fontSize = themeComponentConfig?.h1?.fontSize ?? themeFonts['text-xl'];
      break;
    case 'h2':
      fontSize = themeComponentConfig?.h2?.fontSize ?? themeFonts['text-lg'];
      break;
    case 'h3':
      fontSize = themeComponentConfig?.h3?.fontSize ?? themeFonts['text-md'];
      break;
    case 'h4':
      fontSize = themeComponentConfig?.h4?.fontSize ?? themeFonts['text-sm'];
      break;
    case 'h5':
      fontSize = themeComponentConfig?.h5?.fontSize ?? themeFonts['text-xs'];
      break;
    case 'h6':
      fontSize = themeComponentConfig?.h6?.fontSize ?? themeFonts['text-xxs'];
      break;
    default:
      fontSize = themeFonts['text-sm'];
  }

  let textActiveColor: ColorValue;

  if (activeColor) {
    textActiveColor = activeColor;
  } else if (themeComponentConfig?.activeColor) {
    textActiveColor = themeComponentConfig.activeColor;
  } else {
    textActiveColor = secondary[200];
  }

  let textErrorColor: ColorValue;

  if (errorColor) {
    textErrorColor = errorColor;
  } else if (themeComponentConfig?.errorColor) {
    textErrorColor = themeComponentConfig.errorColor;
  } else {
    textErrorColor = red[600];
  }

  return {
    ...(textColor && { color: textColor }),
    ...(variation && { fontSize }),
    ...(gutterBottom && gutter('marginBottom', gutterBottomSpace)),
    ...(isActive && { color: textActiveColor }),
    ...(disabled && { opacity: 0.3 }),
    ...(error && { color: textErrorColor }),
    ...(sx && generateElementStyles(sx)),
  };
};
