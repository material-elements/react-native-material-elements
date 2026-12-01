import React from 'react';
import { Pressable, View } from 'react-native';
import { Design, IOSColors } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { Text } from '../Typography';
import { iosLabelStyle, iosRowStyle, materialLabelStyle, materialRowStyle, styles } from './ActionSheet.styles';

export interface ActionSheetRowProps {
  label: string;
  design: Design;
  colors: Theme;
  iosColors: IOSColors;
  onPress: () => void;
  testID: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  separator?: boolean;
  bold?: boolean;
}

export const ActionSheetRow = React.memo<ActionSheetRowProps>(
  ({
    label,
    design,
    colors,
    iosColors,
    onPress,
    testID,
    icon,
    destructive = false,
    disabled = false,
    separator = false,
    bold = false,
  }) => {
    const isIOS = design === 'ios';

    return (
      <Pressable
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        style={({ pressed }) => [
          styles.row,
          isIOS ? styles.iosRow : styles.materialRow,
          isIOS ? iosRowStyle(iosColors, pressed, disabled, separator) : materialRowStyle(colors, pressed, disabled, separator),
        ]}>
        {icon ? <View style={isIOS ? styles.iosIcon : styles.materialIcon}>{icon}</View> : null}
        <Text
          design={design}
          variation="body1"
          style={isIOS ? iosLabelStyle(iosColors, destructive, bold) : materialLabelStyle(colors, destructive)}>
          {label}
        </Text>
      </Pressable>
    );
  },
);

ActionSheetRow.displayName = 'ActionSheetRow';
