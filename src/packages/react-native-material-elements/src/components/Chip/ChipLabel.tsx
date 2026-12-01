import React from 'react';
import { useIOSColors, useThemeChipConfigSelector, useThemeColorsSelector } from '../../libraries';
import { Text } from '../Typography';
import { iosLabelStyles, labelStyles } from './Chip.style';
import { ChipProps } from './Chip.types';

type ChipLabelProps = Pick<
  ChipProps,
  'label' | 'labelColor' | 'activeLabelColor' | 'isActive' | 'color' | 'syncBorderAndLabelColor' | 'labelStyles'
> & {
  isIOS: boolean;
  isOutlinedVariant: boolean;
};

export const ChipLabel: React.FC<ChipLabelProps> = ({
  label,
  labelColor,
  activeLabelColor,
  isActive,
  color,
  syncBorderAndLabelColor = false,
  labelStyles: chipLabelStyles,
  isIOS,
  isOutlinedVariant,
}) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const chipThemeConfig = useThemeChipConfigSelector();
  const chipLabelColor = labelColor ?? chipThemeConfig?.labelColor;

  const textStyle = isIOS
    ? iosLabelStyles({ color, iosColors, labelColor: chipLabelColor, isActive, activeLabelColor })
    : labelStyles({
        isOutlinedVariant,
        colors: themeColors,
        labelColor: chipLabelColor,
        color,
        syncBorderAndLabelColor,
        colorSchemeConfig: chipThemeConfig?.colors,
        isActive,
        activeLabelColor,
      });

  return (
    <Text style={[textStyle, chipLabelStyles]} variation="h4" testID="chip-label-test-id">
      {label}
    </Text>
  );
};
