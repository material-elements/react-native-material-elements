import { ColorValue, TextStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, iosFont, iosFontFamily, red, secondary } from '../../libraries';
import { generateElementStyles, gutter } from '../../utils';
import { TextStylesArgs, TextVariation } from './Text.types';

type FontKey = keyof NonNullable<TextStylesArgs['themeFonts']>;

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

const pickTruthy = (...values: (ColorValue | undefined)[]) => values.find(Boolean) as ColorValue;

const getIOSModeColor = (mode: TextStylesArgs['mode'], iosColors: TextStylesArgs['iosColors']) => {
  const byMode = { light: iosColors?.white, dark: iosColors?.black };
  return mode ? byMode[mode] : iosColors?.label;
};

const getIOSTypographyStyles = ({ variation, themeComponentConfig }: TextStylesArgs): TextStyle => {
  const typography = variation ? iosTypography[variation] : undefined;
  if (!variation || !typography) {
    return {};
  }
  return {
    fontSize: themeComponentConfig?.[variation]?.fontSize ?? iosFont[typography.size],
    fontWeight: typography.weight,
    lineHeight: typography.lineHeight,
  };
};

const getIOSBaseStyles = (args: TextStylesArgs): TextStyle => {
  const { variation, mode, color, gutterBottom, gutterBottomSpace, themeComponentConfig, iosColors } = args;
  const defaultColor = variation === 'caption' ? iosColors?.secondaryLabel : getIOSModeColor(mode, iosColors);
  const textColor = color ?? themeComponentConfig?.color ?? defaultColor;

  return {
    ...(iosFontFamily && { fontFamily: iosFontFamily }),
    ...(textColor && { color: textColor }),
    ...getIOSTypographyStyles(args),
    ...(gutterBottom && gutter('marginBottom', gutterBottomSpace)),
  };
};

const getIOSStateStyles = ({
  isActive,
  activeColor,
  disabled,
  error,
  errorColor,
  themeComponentConfig,
  iosColors,
}: TextStylesArgs) => ({
  ...(isActive && { color: activeColor ?? themeComponentConfig?.activeColor ?? iosColors?.blue }),
  ...(disabled && { opacity: IOS_DISABLED_OPACITY }),
  ...(error && { color: errorColor ?? themeComponentConfig?.errorColor ?? iosColors?.red }),
});

const generateIOSTextStyles = (args: TextStylesArgs): TextStyle => ({
  ...getIOSBaseStyles(args),
  ...getIOSStateStyles(args),
  ...(args.sx && generateElementStyles(args.sx)),
});

const materialFontKeys: Record<TextVariation, FontKey> = {
  body1: 'text-2xl',
  body2: 'text-3xl',
  caption: 'text-sm',
  h1: 'text-xl',
  h2: 'text-lg',
  h3: 'text-md',
  h4: 'text-sm',
  h5: 'text-xs',
  h6: 'text-xxs',
};

const getMaterialFontSize = ({ variation, themeComponentConfig, themeFonts }: TextStylesArgs) => {
  const fontKey = variation && materialFontKeys[variation];
  if (!variation || !fontKey || !themeFonts) {
    return themeFonts?.['text-sm'];
  }
  return themeComponentConfig?.[variation]?.fontSize ?? themeFonts[fontKey];
};

const getMaterialBaseColor = ({ mode, themeMode, themeComponentConfig }: TextStylesArgs): ColorValue | undefined => {
  if (themeComponentConfig?.color) {
    return themeComponentConfig.color;
  }
  if (mode === 'light' || (!mode && themeMode === 'dark')) {
    return 'white';
  }
  return mode === 'dark' ? 'black' : undefined;
};

const getMaterialBaseStyles = (args: TextStylesArgs): TextStyle => {
  const { variation, color, gutterBottom, gutterBottomSpace } = args;
  const textColor = color ?? getMaterialBaseColor(args);

  return {
    ...(textColor && { color: textColor }),
    ...(variation && { fontSize: getMaterialFontSize(args) }),
    ...(gutterBottom && gutter('marginBottom', gutterBottomSpace)),
  };
};

const generateMaterialTextStyles = (args: TextStylesArgs): TextStyle => {
  const { isActive, activeColor, disabled, error, errorColor, sx, themeComponentConfig, themeFonts } = args;

  if (!themeFonts) {
    throw new Error('Theme font configuration is not available now please first configure the theme fonts.');
  }

  return {
    ...getMaterialBaseStyles(args),
    ...(isActive && { color: pickTruthy(activeColor, themeComponentConfig?.activeColor, secondary[200]) }),
    ...(disabled && { opacity: 0.3 }),
    ...(error && { color: pickTruthy(errorColor, themeComponentConfig?.errorColor, red[600]) }),
    ...(sx && generateElementStyles(sx)),
  };
};

export const generateTextStyles = (args: TextStylesArgs): TextStyle =>
  args.design === 'ios' ? generateIOSTextStyles(args) : generateMaterialTextStyles(args);
