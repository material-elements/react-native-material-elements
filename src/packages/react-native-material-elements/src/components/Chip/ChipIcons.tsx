import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useThemedProps } from '../../hooks';
import { ChipProps } from './Chip.types';

type ChipIconsProps = Pick<ChipProps, 'startIcon' | 'endIcon' | 'startIconProps' | 'endIconProps'> & {
  labelNode: React.ReactNode;
};

export const ChipIcons: React.FC<ChipIconsProps> = ({ startIcon, endIcon, startIconProps, endIconProps, labelNode }) => {
  const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({ startIcon, endIcon });

  return (
    <>
      {startThemedIcon && (
        <TouchableOpacity activeOpacity={1} {...startIconProps}>
          {startThemedIcon}
        </TouchableOpacity>
      )}
      {labelNode}
      {endThemedIcon && (
        <TouchableOpacity activeOpacity={1} {...endIconProps}>
          {endThemedIcon}
        </TouchableOpacity>
      )}
    </>
  );
};
