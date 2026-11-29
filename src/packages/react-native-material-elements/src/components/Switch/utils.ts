import { ViewStyle } from 'react-native';
import { GetSwitchSizesArgs } from './Switch';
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

export const getSwitchSizes = ({
  size,
  type,
}: GetSwitchSizesArgs): {
  thumbStyles: ViewStyle;
  thumbContainerStyles: ViewStyle;
} => {
  let thumbStyles: ViewStyle = {};
  let thumbContainerStyles: ViewStyle = {};

  const isAndroidSwitch = type === 'android';

  if (size === 'small') {
    thumbContainerStyles.width = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_SMALL : SWITCH_CONTAINER_WIDTH_SMALL;
    thumbContainerStyles.height = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_SMALL : SWITCH_CONTAINER_HEIGHT_SMALL;

    thumbStyles.width = SWITCH_THUMB_WIDTH_SMALL;
    thumbStyles.height = SWITCH_THUMB_HEIGHT_SMALL;
  }

  if (size === 'medium') {
    thumbContainerStyles.width = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_MEDIUM : SWITCH_CONTAINER_WIDTH_MEDIUM;
    thumbContainerStyles.height = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_MEDIUM : SWITCH_CONTAINER_HEIGHT_MEDIUM;
    thumbStyles.width = SWITCH_THUMB_WIDTH_MEDIUM;
    thumbStyles.height = SWITCH_THUMB_HEIGHT_MEDIUM;
  }

  if (size === 'large') {
    thumbContainerStyles.width = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_WIDTH_LARGE : SWITCH_CONTAINER_WIDTH_LARGE;
    thumbContainerStyles.height = isAndroidSwitch ? SWITCH_CONTAINER_ANDROID_MODE_HEIGHT_LARGE : SWITCH_CONTAINER_HEIGHT_LARGE;
    thumbStyles.width = SWITCH_THUMB_WIDTH_LARGE;
    thumbStyles.height = SWITCH_THUMB_HEIGHT_LARGE;
  }

  return { thumbStyles, thumbContainerStyles };
};
