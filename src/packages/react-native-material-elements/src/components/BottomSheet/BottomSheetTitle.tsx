import React from 'react';
import { View } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Design } from '../../libraries/themes/design';
import { Text } from '../Typography';
import { iosTitleStyle, materialTitleStyle, styles } from './BottomSheet.styles';

interface BottomSheetTitleProps {
  design: Design;
  testID: string;
  title?: string;
}

export const BottomSheetTitle: React.FC<BottomSheetTitleProps> = ({ design, testID, title }) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = design === 'ios';

  if (!title) {
    return null;
  }

  return (
    <View style={isIOS ? styles.iosTitle : styles.materialTitle}>
      <Text
        design={design}
        variation="h4"
        accessibilityRole="header"
        testID={`${testID}-title`}
        style={isIOS ? iosTitleStyle(iosColors) : materialTitleStyle(colors)}>
        {title}
      </Text>
    </View>
  );
};
