import React from 'react';
import { Animated, LayoutChangeEvent, Pressable } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { Design } from '../../libraries/themes/design';
import { Text } from '../Typography';
import { getCancelTextStyles, styles } from './SearchBar.styles';

const CANCEL_BUTTON_HIT_SLOP = { top: 4, bottom: 4 };

interface SearchBarCancelProps {
  testID: string;
  active: boolean;
  isIOS: boolean;
  design?: Design;
  color: string;
  cancelText: string;
  animatedStyle: { width: Animated.AnimatedMultiplication<number>; opacity: Animated.Value };
  cancelWidth: Animated.Value;
  onPress: () => void;
}

export const SearchBarCancel = ({
  testID,
  active,
  isIOS,
  design,
  color,
  cancelText,
  animatedStyle,
  cancelWidth,
  onPress,
}: SearchBarCancelProps) => (
  <Animated.View
    testID={`${testID}-cancel-container`}
    pointerEvents={active ? 'auto' : 'none'}
    accessibilityElementsHidden={!active}
    importantForAccessibility={active ? 'auto' : 'no-hide-descendants'}
    style={[styles.cancelClip, animatedStyle]}>
    <Pressable
      testID={`${testID}-cancel-button`}
      accessibilityRole="button"
      accessibilityLabel={cancelText}
      accessibilityState={{ disabled: !active }}
      hitSlop={CANCEL_BUTTON_HIT_SLOP}
      disabled={!active}
      onPress={onPress}
      onLayout={(event: LayoutChangeEvent) => cancelWidth.setValue(event.nativeEvent.layout.width)}
      style={({ pressed }) => [styles.cancelButton, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
      <Text design={design} numberOfLines={1} style={getCancelTextStyles({ isIOS, color })}>
        {cancelText}
      </Text>
    </Pressable>
  </Animated.View>
);
