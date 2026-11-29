import React from 'react';
import { View } from 'react-native';
import { Design, IOSColors } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { Text } from '../Typography';
import {
  iosHeaderStyle,
  iosMessageStyle,
  iosTitleStyle,
  materialMessageStyle,
  materialTitleStyle,
  styles,
} from './ActionSheet.styles';

interface ActionSheetHeaderProps {
  design: Design;
  colors: Theme;
  iosColors: IOSColors;
  testID: string;
  separator: boolean;
  title?: string;
  message?: string;
}

export const ActionSheetHeader: React.FC<ActionSheetHeaderProps> = ({
  design,
  colors,
  iosColors,
  testID,
  separator,
  title,
  message,
}) => {
  const isIOS = design === 'ios';

  return (
    <View style={[isIOS ? styles.iosHeader : styles.materialHeader, isIOS && iosHeaderStyle(iosColors, separator)]}>
      {title ? (
        <Text
          design={design}
          variation="h5"
          accessibilityRole="header"
          testID={`${testID}-title`}
          style={isIOS ? iosTitleStyle(iosColors) : materialTitleStyle(colors)}>
          {title}
        </Text>
      ) : null}
      {message ? (
        <Text
          design={design}
          variation="body2"
          testID={`${testID}-message`}
          style={isIOS ? iosMessageStyle(iosColors, Boolean(title)) : materialMessageStyle(colors)}>
          {message}
        </Text>
      ) : null}
    </View>
  );
};
