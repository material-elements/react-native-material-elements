import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { IOS_PRESSED_OPACITY, IOSColors } from '../../libraries';
import { TextFieldProps } from './Input.types';

// the clear icon is 17px, 14px on each side reaches the 44x44 minimum touch target
const CLEAR_BUTTON_HIT_SLOP = 14;

type ClearButtonMode = NonNullable<TextFieldProps['clearButtonMode']>;

type ClearVisibilityArgs = {
  isIOS: boolean;
  editable: boolean;
  text?: string;
  isFocused: boolean;
  mode?: TextFieldProps['clearButtonMode'];
};

export const shouldShowClearButton = ({ isIOS, editable, text, isFocused, mode = 'while-editing' }: ClearVisibilityArgs) => {
  const visibleByMode: Record<ClearButtonMode, boolean> = {
    never: false,
    always: true,
    'while-editing': isFocused,
    'unless-editing': !isFocused,
  };
  return isIOS && editable && !!text && visibleByMode[mode];
};

type TextFieldClearButtonProps = {
  iosColors: IOSColors;
  onPress: () => void;
};

export const TextFieldClearButton = ({ iosColors, onPress }: TextFieldClearButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel="Clear text"
    hitSlop={CLEAR_BUTTON_HIT_SLOP}
    onPress={onPress}
    style={({ pressed }) => [
      styles.iosClearButton,
      { backgroundColor: iosColors.gray2, opacity: pressed ? IOS_PRESSED_OPACITY : 1 },
    ]}
    testID="text-field-clear-button">
    <View style={[styles.iosClearIcon, { backgroundColor: iosColors.background, transform: [{ rotate: '45deg' }] }]} />
    <View style={[styles.iosClearIcon, { backgroundColor: iosColors.background, transform: [{ rotate: '-45deg' }] }]} />
  </Pressable>
);

const styles = StyleSheet.create({
  iosClearButton: {
    width: 17,
    height: 17,
    marginStart: 8,
    borderRadius: 8.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosClearIcon: {
    position: 'absolute',
    width: 9,
    height: 1.5,
  },
});
