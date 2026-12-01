import { ColorValue, TextStyle, ViewStyle } from 'react-native';
import { iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { getVariant, screenWidth } from '../../utils';
import { GetIOSOtpInputStylesParams, GetOtpInputStylesParams } from './Input.types';

type OtpBorderArgs = Pick<GetOtpInputStylesParams, 'colors' | 'variant' | 'isFocused' | 'error' | 'tintColor' | 'offTintColor'>;

const getOtpBorderColor = ({ colors, variant, isFocused, error, tintColor, offTintColor }: OtpBorderArgs): ColorValue => {
  if (error) {
    return colors.red[500];
  }
  if (isFocused) {
    return tintColor || getVariant({ variant, colors });
  }
  return offTintColor || colors.gray[400];
};

export const getOtpInputStyles = ({
  length,
  colors,
  variant,
  isFocused,
  square,
  error,
  tintColor,
  offTintColor,
}: GetOtpInputStylesParams): TextStyle => {
  const defaultWidth = 50;
  const isExpanded = (length + 1) * defaultWidth > screenWidth;

  return {
    ...(isExpanded ? { flex: 1 } : { width: defaultWidth }),
    color: colors.gray[900],
    borderColor: getOtpBorderColor({ colors, variant, isFocused, error, tintColor, offTintColor }),
    borderRadius: square ? 0 : 8,
  };
};

type IOSHighlightArgs = Pick<
  GetIOSOtpInputStylesParams,
  'colors' | 'isFocused' | 'error' | 'tintColor' | 'offTintColor' | 'underlined'
>;

const getIOSOtpHighlightColor = ({ colors, isFocused, error, tintColor, offTintColor, underlined }: IOSHighlightArgs) => {
  if (error) {
    return colors.red;
  }
  if (isFocused) {
    return tintColor ?? colors.blue;
  }
  return underlined ? offTintColor ?? colors.gray3 : offTintColor;
};

const getIOSOtpSurfaceStyles = ({
  colors,
  square,
  underlined,
  highlightColor,
}: Pick<GetIOSOtpInputStylesParams, 'colors' | 'square' | 'underlined'> & { highlightColor?: ColorValue }): ViewStyle => ({
  backgroundColor: underlined ? 'transparent' : colors.tertiaryFill,
  borderRadius: square ? 0 : iosRadius.md,
  borderWidth: !underlined && highlightColor ? 1.5 : 0,
  ...(underlined && { borderBottomWidth: 2 }),
  borderColor: highlightColor ?? 'transparent',
});

export const getIOSOtpInputStyles = ({
  length,
  colors,
  isFocused,
  square,
  error,
  tintColor,
  offTintColor,
  underlined,
}: GetIOSOtpInputStylesParams): TextStyle => {
  const defaultWidth = 48;
  const isExpanded = (length + 1) * defaultWidth > screenWidth;
  const highlightColor = getIOSOtpHighlightColor({ colors, isFocused, error, tintColor, offTintColor, underlined });

  return {
    ...(isExpanded ? { flex: 1 } : { width: defaultWidth }),
    height: 56,
    color: colors.label,
    fontSize: iosFont.title2,
    fontWeight: '600',
    ...(iosFontFamily && { fontFamily: iosFontFamily }),
    ...getIOSOtpSurfaceStyles({ colors, square, underlined, highlightColor }),
  };
};
