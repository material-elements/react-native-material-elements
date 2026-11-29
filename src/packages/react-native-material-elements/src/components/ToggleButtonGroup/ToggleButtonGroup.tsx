import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import {
  getButtonStyles,
  getContainerStyles,
  getDisabledStyle,
  getGroupColors,
  getHitSlop,
  getLabelStyles,
  styles,
} from './ToggleButtonGroup.styles';
import {
  ToggleButtonGroupMultipleProps,
  ToggleButtonGroupProps,
  ToggleButtonGroupSingleProps,
  ToggleButtonIcon,
  ToggleButtonItem,
  ToggleButtonValue,
} from './ToggleButtonGroup.types';

const toList = (value: ToggleButtonValue | ToggleButtonValue[] | null | undefined): ToggleButtonValue[] => {
  if (value === null || value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
};

const resolveIcon = (icon: ToggleButtonIcon | undefined, color: string, selected: boolean) =>
  typeof icon === 'function' ? icon({ color, selected }) : icon;

export const ToggleButtonGroup = React.forwardRef<View, ToggleButtonGroupProps>((allProps, ref) => {
  const {
    items,
    multiple = false,
    value,
    defaultValue,
    onChange,
    orientation = 'horizontal',
    size = 'medium',
    disabled = false,
    fullWidth = false,
    allowEmpty = true,
    color,
    style,
    sx,
    buttonStyle,
    labelStyle,
    design,
    testID = 'toggle-button-group',
    ...props
  } = allProps;

  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const [internalValue, setInternalValue] = useState<ToggleButtonValue[]>(toList(defaultValue));

  const selectedValues = value !== undefined ? toList(value) : internalValue;
  const groupColors = getGroupColors({ colors, iosColors, isIOS, color });

  const handlePress = (item: ToggleButtonItem) => {
    const isSelected = selectedValues.includes(item.value);
    let nextValues: ToggleButtonValue[];

    if (multiple) {
      const nextSet = new Set(selectedValues);
      if (isSelected) {
        nextSet.delete(item.value);
      } else {
        nextSet.add(item.value);
      }
      nextValues = items.map(current => current.value).filter(current => nextSet.has(current));
    } else {
      nextValues = isSelected ? [] : [item.value];
    }

    if (nextValues.length === 0 && !allowEmpty) {
      return;
    }

    setInternalValue(nextValues);
    if (multiple) {
      (onChange as ToggleButtonGroupMultipleProps['onChange'])?.(nextValues, item);
    } else {
      (onChange as ToggleButtonGroupSingleProps['onChange'])?.(nextValues[0] ?? null, item);
    }
  };

  return (
    <View
      accessibilityRole={multiple ? 'toolbar' : 'radiogroup'}
      {...props}
      ref={ref}
      testID={testID}
      style={[
        styles.container,
        getContainerStyles({ isIOS, orientation, fullWidth, border: groupColors.border }),
        style,
        sx && generateElementStyles(sx),
      ]}>
      {items.map((item, index) => {
        const selected = selectedValues.includes(item.value);
        const buttonDisabled = disabled || !!item.disabled;
        const contentColor = selected ? groupColors.selectedContent : groupColors.content;
        const startIcon = resolveIcon(item.startIcon, contentColor, selected);
        const endIcon = resolveIcon(item.endIcon, contentColor, selected);

        return (
          <Pressable
            key={item.value}
            testID={item.testID ?? `${testID}-button-${index}`}
            accessibilityRole={multiple ? 'togglebutton' : 'radio'}
            accessibilityLabel={item.accessibilityLabel ?? item.label}
            accessibilityState={{ checked: selected, selected, disabled: buttonDisabled }}
            disabled={buttonDisabled}
            hitSlop={getHitSlop(size)}
            onPress={() => handlePress(item)}
            android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
            style={({ pressed }) => [
              styles.button,
              fullWidth && orientation === 'horizontal' && styles.buttonFill,
              getButtonStyles({
                size,
                isIOS,
                first: index === 0,
                orientation,
                border: groupColors.border,
                background: selected ? groupColors.selectedBackground : groupColors.background,
                fullWidth,
              }),
              buttonDisabled && getDisabledStyle(isIOS),
              isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
              buttonStyle,
            ]}>
            {!!startIcon && <View style={!!item.label && styles.startIcon}>{startIcon}</View>}
            {!!item.label && (
              <Text numberOfLines={1} style={[getLabelStyles({ size, isIOS, color: contentColor, selected }), labelStyle]}>
                {item.label}
              </Text>
            )}
            {!!endIcon && <View style={!!item.label && styles.endIcon}>{endIcon}</View>}
          </Pressable>
        );
      })}
    </View>
  );
});

ToggleButtonGroup.displayName = 'ToggleButtonGroup';
