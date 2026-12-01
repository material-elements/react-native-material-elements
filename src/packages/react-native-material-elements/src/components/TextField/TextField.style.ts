import { ColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import {
  INPUT_DEFAULT_BORDER_WIDTH,
  INPUT_DEFAULT_HEIGHT,
  IOS_INPUT_DEFAULT_HEIGHT,
  TRANSLATE_Y_ANIMATED_DEFAULT_POSITION,
} from './constants';
import {
  BaseInputStylesProps,
  IOSOutlineStyles,
  LabelTextStylesProps,
  LabelTransformStyleProps,
  OutlineStyles,
  TextFiledVariation,
  TextInputStylesProps,
} from './Input.types';

const baseInputDefaultStyles: ViewStyle = {
  position: 'relative',
  zIndex: 12,
  backgroundColor: 'transparent',
};

const variantInputStyles: Partial<Record<string, ViewStyle>> = {
  outlined: {},
  filled: {},
  standard: { marginBottom: -10 },
};

export const textInputStyles = ({ variant, endAdornment, startAdornment }: TextInputStylesProps): StyleProp<ViewStyle> => {
  const adornmentStyles: ViewStyle = { flex: 1, ...(endAdornment || startAdornment ? { width: '90%' } : {}) };
  const variantStyles = variant ? variantInputStyles[variant] : undefined;

  return variantStyles ? { ...baseInputDefaultStyles, ...adornmentStyles, ...variantStyles } : baseInputDefaultStyles;
};

const getLabelColor = ({
  colors,
  variant,
  error,
  errorColor,
}: Omit<LabelTextStylesProps, 'ignoreOpacityOnNonEditable'>): ColorValue => {
  if (error) {
    return errorColor ?? colors.red[500];
  }
  return variant === 'outlined' ? colors.gray[800] : colors.white[50];
};

export const labelTextStyles = ({ ignoreOpacityOnNonEditable, ...colorArgs }: LabelTextStylesProps): TextStyle => ({
  color: getLabelColor(colorArgs),
  ...(ignoreOpacityOnNonEditable && { opacity: 1 }),
});

export const baseInputStyles = ({ colors, variant, height = INPUT_DEFAULT_HEIGHT }: BaseInputStylesProps): TextStyle => {
  const baseStyles: TextStyle = {
    color: variant === 'outlined' ? colors.gray[800] : colors.gray[200],
    minHeight: height,
    width: '100%',
  };
  return baseStyles;
};

const getOutlineBorderColor = ({
  error,
  errorColor,
  isFocused,
  activeColor,
  colors,
}: Pick<OutlineStyles, 'error' | 'errorColor' | 'isFocused' | 'activeColor' | 'colors'>): ColorValue => {
  if (error) {
    return errorColor ?? colors.red[500];
  }
  return isFocused ? activeColor ?? colors.lightBlue[500] : colors.gray[400];
};

export const outlineStyles = ({
  error,
  errorColor,
  isFocused,
  activeColor,
  colors,
  editable,
  variant,
  ignoreOpacityOnNonEditable,
  square,
  borderRadius,
}: OutlineStyles): ViewStyle => ({
  borderWidth: variant === 'outlined' ? 0.6 : 0,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  opacity: editable || ignoreOpacityOnNonEditable ? 1 : 0.6,
  borderRadius: square ? 0 : borderRadius,
  borderColor: getOutlineBorderColor({ error, errorColor, isFocused, activeColor, colors }),
});

export const inputOutlineVariationStyles = (variation: TextFiledVariation, colors: Theme): ViewStyle => {
  const outlineDefaultStyles: ViewStyle = {
    width: '100%',
    borderRadius: 6,
    borderWidth: INPUT_DEFAULT_BORDER_WIDTH,
    borderColor: colors.gray[500],
    paddingHorizontal: 14,
    position: 'relative',
    backgroundColor: 'transparent',
  };

  switch (variation) {
    case 'outlined':
      return outlineDefaultStyles;
    case 'filled':
      return {
        ...outlineDefaultStyles,
        borderWidth: 0,
        borderColor: 'transparent',
        backgroundColor: colors.gray[500],
        borderBottomEndRadius: 0,
        borderBottomStartRadius: 0,
        borderBottomWidth: INPUT_DEFAULT_BORDER_WIDTH,
      };
  }
};

export const labelTransformStyle = ({
  colors,
  textHeight,
  labelAnimatedValue,
  variant,
  placeholderLeftPosition,
  translateYAnimatedPosition = TRANSLATE_Y_ANIMATED_DEFAULT_POSITION,
}: LabelTransformStyleProps): StyleProp<ViewStyle> => {
  const isOutlinedVariant = variant === 'outlined';

  const getOutputRange = () => {
    let outputRange = [-(textHeight / 2), translateYAnimatedPosition + -(textHeight / 2)];
    return outputRange;
  };

  const transform: ViewStyle['transform'] = [
    {
      translateY: labelAnimatedValue ? labelAnimatedValue.interpolate({ inputRange: [0, 1], outputRange: getOutputRange() }) : 0,
    },
    {
      scale: labelAnimatedValue ? labelAnimatedValue.interpolate({ inputRange: [0, 1], outputRange: [1, 0.8] }) : 1,
    },
  ];

  return {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: isOutlinedVariant ? colors.white[50] : 'transparent',
    start: placeholderLeftPosition ?? 0,
    paddingHorizontal: 8,
    top: '50%',
    transform,
  };
};

export const iosBaseInputStyles = ({
  colors,
  height = IOS_INPUT_DEFAULT_HEIGHT,
  multiline,
}: {
  colors: IOSColors;
  height?: BaseInputStylesProps['height'];
  multiline?: boolean;
}): TextStyle => ({
  color: colors.label,
  fontSize: iosFont.body,
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
  minHeight: height,
  width: '100%',
  paddingVertical: multiline ? 10 : 0,
  textAlignVertical: multiline ? 'top' : 'center',
});

const getIOSHighlightColor = ({ error, errorColor, isFocused, activeColor, colors }: IOSOutlineStyles) => {
  if (error) {
    return errorColor ?? colors.red;
  }
  return isFocused ? activeColor : undefined;
};

export const iosOutlineStyles = (args: IOSOutlineStyles): ViewStyle => {
  const { colors, editable, ignoreOpacityOnNonEditable, square, borderRadius = iosRadius.md } = args;
  const highlightColor = getIOSHighlightColor(args);

  return {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    paddingHorizontal: 12,
    backgroundColor: colors.tertiaryFill,
    borderRadius: square ? 0 : borderRadius,
    borderWidth: highlightColor ? 1.5 : 0,
    borderColor: highlightColor ?? 'transparent',
    opacity: editable || ignoreOpacityOnNonEditable ? 1 : IOS_DISABLED_OPACITY,
  };
};
