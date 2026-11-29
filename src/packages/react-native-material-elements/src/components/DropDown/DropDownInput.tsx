import React from 'react';
import { LayoutChangeEvent } from 'react-native';
import { Design } from '../../libraries';
import { IconInput, TextField } from '../TextField';
import { TextFieldProps } from '../types';
import { DropDownProps } from './DropDown.types';

interface DropDownInputProps
  extends Pick<DropDownProps, 'variation' | 'placeholder' | 'inputStartAdornment' | 'inputEndAdornment'> {
  value: string;
  onLayout: (event: LayoutChangeEvent) => void;
  testID?: string;
  design?: Design;
}

/**
 * Read only input that shows the current selection. Presses are handled by the wrapping touchable.
 */
export const DropDownInput = React.memo(
  ({
    variation = 'outlined',
    placeholder,
    inputStartAdornment,
    inputEndAdornment,
    value,
    onLayout,
    testID,
    design,
  }: DropDownInputProps) => {
    const commonProps: TextFieldProps = {
      placeholder,
      startAdornment: inputStartAdornment,
      endAdornment: inputEndAdornment,
      ignoreOpacityOnNonEditable: true,
      editable: false,
      value,
    };

    switch (variation) {
      case 'filled':
      case 'outlined':
        return (
          <TextField
            onLayout={onLayout}
            pointerEvents="none"
            testID={testID}
            variant={variation}
            design={design}
            {...commonProps}
          />
        );
      case 'icon':
        return <IconInput onLayout={onLayout} pointerEvents="none" testID={testID} design={design} {...commonProps} />;
      default:
        return null;
    }
  },
);

DropDownInput.displayName = 'DropDownInput';
