import { Animated, ImageSourcePropType } from 'react-native';
import { maxLength, screenHeight } from '../../utils';
import { SNACK_BAR_SCREEN_GAP } from './constants';
import { SnackbarPosition, SnackbarProperties, SnackbarProps } from './Snackbar.types';

const defaultSuccessImage = require('./images/success.png');
const defaultFailureImage = require('./images/error.png');
const defaultInfoImage = require('./images/info.png');
const defaultWarningImage = require('./images/warning.png');

const DEFAULT_IMAGES: Record<SnackbarProperties['type'], ImageSourcePropType> = {
  error: defaultFailureImage,
  success: defaultSuccessImage,
  info: defaultInfoImage,
  warning: defaultWarningImage,
};

type ImageOverrides = Pick<SnackbarProps, 'successImageSource' | 'failureImageSource' | 'InfoImageSource' | 'warningImageSource'>;

export const resolveAdornmentSource = (
  type: SnackbarProperties['type'] | undefined,
  { successImageSource, failureImageSource, InfoImageSource, warningImageSource }: ImageOverrides,
): ImageSourcePropType => {
  if (!type) {
    return defaultInfoImage;
  }
  const overrides: Record<SnackbarProperties['type'], ImageSourcePropType | undefined> = {
    error: failureImageSource as ImageSourcePropType | undefined,
    success: successImageSource as ImageSourcePropType | undefined,
    info: InfoImageSource as ImageSourcePropType | undefined,
    warning: warningImageSource as ImageSourcePropType | undefined,
  };
  return overrides[type] ?? DEFAULT_IMAGES[type] ?? defaultInfoImage;
};

export const resolveMessage = (config: SnackbarProperties, messageMaxLength?: number) => {
  if (config.messageMaxLength) {
    return maxLength(config.message, config.messageMaxLength);
  }
  if (messageMaxLength && config.message) {
    return maxLength(config.message, messageMaxLength);
  }
  return config.message;
};

export const getHiddenTranslateY = (position: SnackbarPosition, height?: number) =>
  position === 'top' ? -(height || 100) : screenHeight;

export const getVisibleTranslateY = (position: SnackbarPosition, extraSpace: number, height?: number) => {
  const snackbarHeight = height ? height + SNACK_BAR_SCREEN_GAP : 100;
  return position === 'top' ? 30 + extraSpace : screenHeight - snackbarHeight - extraSpace;
};

export const createSnackbarAnimation = (
  opacityValue: Animated.Value,
  translateY: Animated.Value,
  toOpacity: number,
  toTranslateY: number,
  reduceMotion: boolean,
) =>
  Animated.parallel([
    Animated.timing(opacityValue, {
      toValue: toOpacity,
      ...(reduceMotion && { duration: 0 }),
      useNativeDriver: true,
    }),
    reduceMotion
      ? Animated.timing(translateY, { toValue: toTranslateY, duration: 0, useNativeDriver: true })
      : Animated.spring(translateY, { toValue: toTranslateY, useNativeDriver: true }),
  ]);
