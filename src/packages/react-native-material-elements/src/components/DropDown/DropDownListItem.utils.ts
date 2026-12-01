import React from 'react';
import { ColorSchemeName, ColorValue } from 'react-native';
import { gray, iosFont, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';

export const resolveItemAdornments = ({
  isSelected,
  displaySelectedAdornment,
  startAdornment,
  endAdornment,
}: {
  isSelected: boolean;
  displaySelectedAdornment?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}) => {
  if (!displaySelectedAdornment) {
    return { start: startAdornment, end: endAdornment };
  }
  return { start: isSelected ? startAdornment : null, end: isSelected ? endAdornment : null };
};

export const getItemTextColor = ({
  isIOS,
  colorScheme,
  isSelected,
  themeColors,
  iosColors,
}: {
  isIOS: boolean;
  colorScheme: ColorSchemeName;
  isSelected: boolean;
  themeColors: Theme;
  iosColors: IOSColors;
}): string => {
  if (isIOS) {
    return iosColors.label;
  }
  if (colorScheme === 'dark') {
    return themeColors.gray[900];
  }
  return isSelected ? gray[50] : gray[900];
};

export const getItemSelectedColor = (isIOS: boolean, activeItemColor?: ColorValue) =>
  isIOS ? activeItemColor : activeItemColor ?? gray[600];

export const getItemAccessibility = (multiselect: boolean | undefined, isSelected: boolean) => ({
  accessibilityRole: multiselect ? ('checkbox' as const) : ('menuitem' as const),
  accessibilityState: multiselect ? { selected: isSelected, checked: isSelected } : { selected: isSelected },
});

export const getSecondaryLabelStyles = (isIOS: boolean, color: string) => (isIOS ? { color, fontSize: iosFont.body } : { color });
