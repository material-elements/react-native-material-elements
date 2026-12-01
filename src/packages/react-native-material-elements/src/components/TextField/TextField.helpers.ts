import { iosRadius } from '../../libraries';
import {
  INPUT_DEFAULT_BORDER_RADIUS,
  PLACEHOLDER_FILED_INPUT_LEFT_POSITION,
  PLACEHOLDER_OUTLINE_LEFT_POSITION,
} from './constants';
import { TextFieldProps } from './Input.types';

type FloatingArgs = Pick<TextFieldProps, 'value' | 'startAdornment'> & { isFocused: boolean; inputIsFocused?: boolean };

export const isLabelFloating = ({ isFocused, inputIsFocused, value, startAdornment }: FloatingArgs) =>
  Boolean(isFocused || value || startAdornment || inputIsFocused);

export const shouldShowLabel = (isIOS: boolean, hideLabel: boolean, placeholder?: string) =>
  !isIOS && !hideLabel && !!placeholder;

export const getInputPlaceholder = (isIOS: boolean, hideLabel: boolean, placeholder?: string) =>
  isIOS || hideLabel ? placeholder : undefined;

export const resolveBorderRadius = (borderRadius: number | undefined, isIOS: boolean) =>
  borderRadius ?? (isIOS ? iosRadius.md : INPUT_DEFAULT_BORDER_RADIUS);

export const getPlaceholderLeftPosition = (isOutlined: boolean) =>
  isOutlined ? PLACEHOLDER_OUTLINE_LEFT_POSITION : PLACEHOLDER_FILED_INPUT_LEFT_POSITION;
