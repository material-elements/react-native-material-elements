import React from 'react';
import { View, ViewProps } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { StyledProps } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { Theme } from '../../libraries/types';
import { generateSegmentContainerStyle, styles } from './SegmentedControl.styles';

export interface SegmentedControlContainerProps extends ViewProps, StyledProps {
  /**
   * Visual design of the component. `ios` renders the native iOS segmented control (white thumb on a gray fill) on every platform.
   * Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;
}
export interface GenerateSegmentContainerStyle {
  themeColors: Theme;
}

export const SegmentedControlContainer: React.FC<SegmentedControlContainerProps> = function ({ style, design, ...props }) {
  const themeColors = useThemeColorsSelector();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();
  const { getStyleFromProps } = useRestyle(props);

  return (
    <View
      style={[
        styles.container,
        isIOS
          ? [styles.iosContainer, { backgroundColor: iosColors.tertiaryFill }]
          : generateSegmentContainerStyle({ themeColors }),
        getStyleFromProps(),
        style,
      ]}
      {...props}
    />
  );
};
