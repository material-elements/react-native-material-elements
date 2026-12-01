import { ViewStyle } from 'react-native';
import { GetIconInputStyles } from './IconInput';
import {
  INPUT_DEFAULT_HEIGHT,
  INPUT_LARGE_HEIGHT,
  INPUT_SMALL_HEIGHT,
  IOS_INPUT_DEFAULT_HEIGHT,
  IOS_INPUT_LARGE_HEIGHT,
  IOS_INPUT_SMALL_HEIGHT,
} from './constants';

type InputHeight = NonNullable<GetIconInputStyles['inputHeight']>;

const iosMinHeights: Record<InputHeight, number> = {
  small: IOS_INPUT_SMALL_HEIGHT,
  medium: IOS_INPUT_DEFAULT_HEIGHT,
  large: IOS_INPUT_LARGE_HEIGHT,
};

const materialMinHeights: Record<InputHeight, number> = {
  small: INPUT_SMALL_HEIGHT,
  medium: INPUT_DEFAULT_HEIGHT,
  large: INPUT_LARGE_HEIGHT,
};

export const getIconInputStyles = ({ inputHeight, design }: GetIconInputStyles): ViewStyle => {
  if (design === 'ios') {
    return { minHeight: inputHeight ? iosMinHeights[inputHeight] : IOS_INPUT_DEFAULT_HEIGHT };
  }
  return { minHeight: inputHeight ? materialMinHeights[inputHeight] : INPUT_LARGE_HEIGHT };
};
