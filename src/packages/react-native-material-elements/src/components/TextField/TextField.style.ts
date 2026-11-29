import { ColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { getVariant, screenWidth } from '../../utils';
import {
  INPUT_DEFAULT_BORDER_WIDTH,
  INPUT_DEFAULT_HEIGHT,
  INPUT_LARGE_HEIGHT,
  INPUT_SMALL_HEIGHT,
  IOS_INPUT_DEFAULT_HEIGHT,
  IOS_INPUT_LARGE_HEIGHT,
  IOS_INPUT_SMALL_HEIGHT,
  TRANSLATE_Y_ANIMATED_DEFAULT_POSITION,
} from './constants';
import { GetIconInputStyles } from './IconInput';
import {
  BaseInputStylesProps,
  GetIOSOtpInputStylesParams,
  GetOtpInputStylesParams,
  LabelTextStylesProps,
  IOSOutlineStyles,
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

export const textInputStyles = ({ variant, endAdornment, startAdornment }: TextInputStylesProps): StyleProp<ViewStyle> => {
  const adornmentStyles: StyleProp<ViewStyle> = {
    flex: 1,
  };

  if (endAdornment || startAdornment) {
    adornmentStyles.width = '90%';
  }

  if (variant === 'outlined' || variant === 'filled') {
    return { ...baseInputDefaultStyles, ...adornmentStyles };
  } else if (variant === 'standard') {
    return { ...baseInputDefaultStyles, ...adornmentStyles, marginBottom: -10 };
  }
  return baseInputDefaultStyles;
};

export const labelTextStyles = ({
  colors,
  variant,
  ignoreOpacityOnNonEditable,
  error,
  errorColor,
}: LabelTextStylesProps): TextStyle => {
  let color: ColorValue;

  if (variant === 'outlined' && !error) {
    color = colors.gray[800];
  } else if (error) {
    color = errorColor ?? colors.red[500];
  } else {
    color = colors.white[50];
  }

  return {
    color,
    ...(ignoreOpacityOnNonEditable && { opacity: 1 }),
  };
};

export const baseInputStyles = ({ colors, variant, height = INPUT_DEFAULT_HEIGHT }: BaseInputStylesProps): TextStyle => {
  const baseStyles: TextStyle = {
    color: variant === 'outlined' ? colors.gray[800] : colors.gray[200],
    minHeight: height,
    width: '100%',
  };
  return baseStyles;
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
}: OutlineStyles): ViewStyle => {
  const baseStyles: ViewStyle = {
    borderWidth: variant === 'outlined' ? 0.6 : 0,
    borderColor: colors.gray[400],
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    opacity: editable || ignoreOpacityOnNonEditable ? 1 : 0.6,
    borderRadius: square ? 0 : borderRadius,
  };

  let borderColor: ColorValue;

  if (error) {
    borderColor = errorColor ?? colors.red[500];
  } else if (isFocused) {
    borderColor = activeColor ?? colors.lightBlue[500];
  } else {
    borderColor = colors.gray[400];
  }

  return { ...baseStyles, borderColor };
};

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

  let borderColor: ColorValue;

  if (error) {
    borderColor = colors.red[500];
  } else if (tintColor && isFocused) {
    borderColor = tintColor;
  } else if (offTintColor && !isFocused) {
    borderColor = offTintColor;
  } else if (isFocused) {
    borderColor = getVariant({ variant, colors });
  } else {
    borderColor = colors.gray[400];
  }

  return {
    ...(isExpanded ? { flex: 1 } : { width: defaultWidth }),
    color: colors.gray[900],
    borderColor,
    borderRadius: square ? 0 : 8,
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

export const iosOutlineStyles = ({
  error,
  errorColor,
  isFocused,
  activeColor,
  colors,
  editable,
  ignoreOpacityOnNonEditable,
  square,
  borderRadius = iosRadius.md,
}: IOSOutlineStyles): ViewStyle => {
  const highlightColor = error ? errorColor ?? colors.red : isFocused ? activeColor : undefined;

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

  let highlightColor: ColorValue | undefined;

  if (error) {
    highlightColor = colors.red;
  } else if (isFocused) {
    highlightColor = tintColor ?? colors.blue;
  } else if (underlined) {
    highlightColor = offTintColor ?? colors.gray3;
  } else {
    highlightColor = offTintColor;
  }

  return {
    ...(isExpanded ? { flex: 1 } : { width: defaultWidth }),
    height: 56,
    color: colors.label,
    fontSize: iosFont.title2,
    fontWeight: '600',
    ...(iosFontFamily && { fontFamily: iosFontFamily }),
    backgroundColor: underlined ? 'transparent' : colors.tertiaryFill,
    borderRadius: square ? 0 : iosRadius.md,
    borderWidth: !underlined && highlightColor ? 1.5 : 0,
    ...(underlined && { borderBottomWidth: 2 }),
    borderColor: highlightColor ?? 'transparent',
  };
};

export const getIconInputStyles = ({ inputHeight, design }: GetIconInputStyles): ViewStyle => {
  if (design === 'ios') {
    if (inputHeight === 'small') {
      return { minHeight: IOS_INPUT_SMALL_HEIGHT };
    }
    return { minHeight: inputHeight === 'large' ? IOS_INPUT_LARGE_HEIGHT : IOS_INPUT_DEFAULT_HEIGHT };
  }

  if (inputHeight === 'small') {
    return { minHeight: INPUT_SMALL_HEIGHT };
  } else if (inputHeight === 'medium') {
    return { minHeight: INPUT_DEFAULT_HEIGHT };
  } else {
    return { minHeight: INPUT_LARGE_HEIGHT };
  }
};
