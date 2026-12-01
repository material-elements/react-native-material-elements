import React, { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { applyDefaults } from '../../utils/applyDefaults';
import { getNextValues, toList } from './ToggleButtonGroup.helpers';
import { getContainerStyles, getGroupColors, styles } from './ToggleButtonGroup.styles';
import {
  ToggleButtonGroupMultipleProps,
  ToggleButtonGroupProps,
  ToggleButtonGroupSingleProps,
  ToggleButtonItem,
  ToggleButtonValue,
} from './ToggleButtonGroup.types';
import { ToggleButtonGroupItem } from './ToggleButtonGroupItem';

const TOGGLE_BUTTON_GROUP_DEFAULTS = {
  multiple: false,
  orientation: 'horizontal',
  size: 'medium',
  disabled: false,
  fullWidth: false,
  allowEmpty: true,
  testID: 'toggle-button-group',
} as const;

export const ToggleButtonGroup = React.forwardRef<View, ToggleButtonGroupProps>((allProps, ref) => {
  const {
    items,
    multiple,
    value,
    defaultValue,
    onChange,
    orientation,
    size,
    disabled,
    fullWidth,
    allowEmpty,
    color,
    style,
    sx,
    buttonStyle,
    labelStyle,
    design,
    testID,
    ...props
  } = applyDefaults(allProps, TOGGLE_BUTTON_GROUP_DEFAULTS);

  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const [internalValue, setInternalValue] = useState<ToggleButtonValue[]>(toList(defaultValue));

  const selectedValues = useMemo(() => (value !== undefined ? toList(value) : internalValue), [value, internalValue]);
  const groupColors = useMemo(() => getGroupColors({ colors, iosColors, isIOS, color }), [colors, iosColors, isIOS, color]);

  const handlePress = useCallback(
    (item: ToggleButtonItem) => {
      const nextValues = getNextValues({ selectedValues, item, items, multiple });

      if (nextValues.length === 0 && !allowEmpty) {
        return;
      }

      setInternalValue(nextValues);
      if (multiple) {
        (onChange as ToggleButtonGroupMultipleProps['onChange'])?.(nextValues, item);
      } else {
        (onChange as ToggleButtonGroupSingleProps['onChange'])?.(nextValues[0] ?? null, item);
      }
    },
    [selectedValues, items, multiple, allowEmpty, onChange],
  );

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
      {items.map((item, index) => (
        <ToggleButtonGroupItem
          key={item.value}
          item={item}
          index={index}
          selected={selectedValues.includes(item.value)}
          groupDisabled={disabled}
          multiple={multiple}
          size={size}
          orientation={orientation}
          fullWidth={fullWidth}
          isIOS={isIOS}
          testID={testID}
          groupColors={groupColors}
          buttonStyle={buttonStyle}
          labelStyle={labelStyle}
          onPress={handlePress}
        />
      ))}
    </View>
  );
});

ToggleButtonGroup.displayName = 'ToggleButtonGroup';
