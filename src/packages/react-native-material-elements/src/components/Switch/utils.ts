import { ViewStyle } from 'react-native';
import { GetSwitchSizesArgs } from './Switch.types';
import {
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_LARGE,
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_MEDIUM,
  SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_SMALL,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_LARGE,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_MEDIUM,
  SWITCH_CONTAINER_ANDROID_MODE_WIDTH_SMALL,
  SWITCH_CONTAINER_HEIGHT_LARGE,
  SWITCH_CONTAINER_HEIGHT_MEDIUM,
  SWITCH_CONTAINER_HEIGHT_SMALL,
  SWITCH_CONTAINER_WIDTH_LARGE,
  SWITCH_CONTAINER_WIDTH_MEDIUM,
  SWITCH_CONTAINER_WIDTH_SMALL,
  SWITCH_IOS_CONTAINER_HEIGHT,
  SWITCH_IOS_CONTAINER_WIDTH,
  SWITCH_IOS_SIZE_SCALE,
  SWITCH_IOS_THUMB_SIZE,
  SWITCH_THUMB_HEIGHT_LARGE,
  SWITCH_THUMB_HEIGHT_MEDIUM,
  SWITCH_THUMB_HEIGHT_SMALL,
  SWITCH_THUMB_WIDTH_LARGE,
  SWITCH_THUMB_WIDTH_MEDIUM,
  SWITCH_THUMB_WIDTH_SMALL,
} from './constants';

export const getIOSSwitchSizes = (
  size: GetSwitchSizesArgs['size'] = 'medium',
): {
  thumbStyles: ViewStyle;
  thumbContainerStyles: ViewStyle;
} => {
  const scale = SWITCH_IOS_SIZE_SCALE[size];
  const thumbSize = Math.round(SWITCH_IOS_THUMB_SIZE * scale);

  return {
    thumbContainerStyles: {
      width: Math.round(SWITCH_IOS_CONTAINER_WIDTH * scale),
      height: Math.round(SWITCH_IOS_CONTAINER_HEIGHT * scale),
      borderRadius: SWITCH_IOS_CONTAINER_HEIGHT * scale,
    },
    thumbStyles: { width: thumbSize, height: thumbSize, borderRadius: thumbSize / 2 },
  };
};

type SizeConfig = {
  container: { regular: [number, number]; android: [number, number] };
  thumb: [number, number];
};

const SWITCH_SIZE_CONFIG: Record<NonNullable<GetSwitchSizesArgs['size']>, SizeConfig> = {
  small: {
    container: {
      regular: [SWITCH_CONTAINER_WIDTH_SMALL, SWITCH_CONTAINER_HEIGHT_SMALL],
      android: [SWITCH_CONTAINER_ANDROID_MODE_WIDTH_SMALL, SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_SMALL],
    },
    thumb: [SWITCH_THUMB_WIDTH_SMALL, SWITCH_THUMB_HEIGHT_SMALL],
  },
  medium: {
    container: {
      regular: [SWITCH_CONTAINER_WIDTH_MEDIUM, SWITCH_CONTAINER_HEIGHT_MEDIUM],
      android: [SWITCH_CONTAINER_ANDROID_MODE_WIDTH_MEDIUM, SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_MEDIUM],
    },
    thumb: [SWITCH_THUMB_WIDTH_MEDIUM, SWITCH_THUMB_HEIGHT_MEDIUM],
  },
  large: {
    container: {
      regular: [SWITCH_CONTAINER_WIDTH_LARGE, SWITCH_CONTAINER_HEIGHT_LARGE],
      android: [SWITCH_CONTAINER_ANDROID_MODE_WIDTH_LARGE, SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_LARGE],
    },
    thumb: [SWITCH_THUMB_WIDTH_LARGE, SWITCH_THUMB_HEIGHT_LARGE],
  },
};

export const getSwitchSizes = ({
  size,
  type,
}: GetSwitchSizesArgs): {
  thumbStyles: ViewStyle;
  thumbContainerStyles: ViewStyle;
} => {
  const config = size ? SWITCH_SIZE_CONFIG[size] : undefined;

  if (!config) {
    return { thumbStyles: {}, thumbContainerStyles: {} };
  }

  const [width, height] = type === 'android' ? config.container.android : config.container.regular;
  const [thumbWidth, thumbHeight] = config.thumb;

  return {
    thumbStyles: { width: thumbWidth, height: thumbHeight },
    thumbContainerStyles: { width, height },
  };
};
