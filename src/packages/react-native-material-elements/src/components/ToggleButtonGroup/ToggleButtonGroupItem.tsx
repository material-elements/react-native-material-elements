import React, { useCallback } from 'react';
import { Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { resolveIcon } from './ToggleButtonGroup.helpers';
import { getButtonStyles, getDisabledStyle, getHitSlop, getLabelStyles, styles } from './ToggleButtonGroup.styles';
import { ToggleButtonGroupOrientation, ToggleButtonGroupSize, ToggleButtonItem } from './ToggleButtonGroup.types';

type GroupColors = {
  border: string;
  selectedBackground: string;
  selectedContent: string;
  background: string;
  content: string;
};

export type ToggleButtonGroupItemProps = {
  item: ToggleButtonItem;
  index: number;
  selected: boolean;
  groupDisabled: boolean;
  multiple: boolean;
  size: ToggleButtonGroupSize;
  orientation: ToggleButtonGroupOrientation;
  fullWidth: boolean;
  isIOS: boolean;
  testID: string;
  groupColors: GroupColors;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onPress: (item: ToggleButtonItem) => void;
};

type ButtonStyleArgs = {
  isIOS: boolean;
  fullWidth: boolean;
  orientation: ToggleButtonGroupOrientation;
  buttonDisabled: boolean;
  pressed: boolean;
  baseStyle: ViewStyle;
  buttonStyle?: StyleProp<ViewStyle>;
};

const getPressableStyle = ({
  isIOS,
  fullWidth,
  orientation,
  buttonDisabled,
  pressed,
  baseStyle,
  buttonStyle,
}: ButtonStyleArgs) => [
  styles.button,
  fullWidth && orientation === 'horizontal' && styles.buttonFill,
  baseStyle,
  buttonDisabled && getDisabledStyle(isIOS),
  isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
  buttonStyle,
];

type BaseStyleArgs = Pick<
  ToggleButtonGroupItemProps,
  'size' | 'isIOS' | 'index' | 'orientation' | 'groupColors' | 'selected' | 'fullWidth'
>;

const getBaseStyle = ({ size, isIOS, index, orientation, groupColors, selected, fullWidth }: BaseStyleArgs) =>
  getButtonStyles({
    size,
    isIOS,
    first: index === 0,
    orientation,
    border: groupColors.border,
    background: selected ? groupColors.selectedBackground : groupColors.background,
    fullWidth,
  });

const ItemIcon = ({ icon, hasLabel, spacing }: { icon: React.ReactNode; hasLabel: boolean; spacing: ViewStyle }) =>
  icon ? <View style={hasLabel && spacing}>{icon}</View> : null;

const ToggleButtonGroupItemComponent = ({
  item,
  index,
  selected,
  groupDisabled,
  multiple,
  size,
  orientation,
  fullWidth,
  isIOS,
  testID,
  groupColors,
  buttonStyle,
  labelStyle,
  onPress,
}: ToggleButtonGroupItemProps) => {
  const buttonDisabled = groupDisabled || !!item.disabled;
  const contentColor = selected ? groupColors.selectedContent : groupColors.content;
  const hasLabel = !!item.label;
  const baseStyle = getBaseStyle({ size, isIOS, index, orientation, groupColors, selected, fullWidth });

  const handlePress = useCallback(() => onPress(item), [onPress, item]);
  const getStyle = useCallback(
    ({ pressed }: { pressed: boolean }) =>
      getPressableStyle({ isIOS, fullWidth, orientation, buttonDisabled, pressed, baseStyle, buttonStyle }),
    [isIOS, fullWidth, orientation, buttonDisabled, baseStyle, buttonStyle],
  );

  return (
    <Pressable
      testID={item.testID ?? `${testID}-button-${index}`}
      accessibilityRole={multiple ? 'togglebutton' : 'radio'}
      accessibilityLabel={item.accessibilityLabel ?? item.label}
      accessibilityState={{ checked: selected, selected, disabled: buttonDisabled }}
      disabled={buttonDisabled}
      hitSlop={getHitSlop(size)}
      onPress={handlePress}
      android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
      style={getStyle}>
      <ItemIcon icon={resolveIcon(item.startIcon, contentColor, selected)} hasLabel={hasLabel} spacing={styles.startIcon} />
      {hasLabel && (
        <Text numberOfLines={1} style={[getLabelStyles({ size, isIOS, color: contentColor, selected }), labelStyle]}>
          {item.label}
        </Text>
      )}
      <ItemIcon icon={resolveIcon(item.endIcon, contentColor, selected)} hasLabel={hasLabel} spacing={styles.endIcon} />
    </Pressable>
  );
};

export const ToggleButtonGroupItem = React.memo(ToggleButtonGroupItemComponent);
