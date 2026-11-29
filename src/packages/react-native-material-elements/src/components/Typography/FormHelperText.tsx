import React from 'react';
import { Text as RnText } from 'react-native';
import { useDesign, useIOSColors } from '../../libraries';
import { TextProps } from './Text.types';
import { Text } from './Text';

export const FormHelperText = React.forwardRef<RnText, TextProps>((props, ref) => {
  const isIOS = useDesign(props.design) === 'ios';
  const iosColors = useIOSColors();

  // iOS footnote with the secondary label color
  const iosProps: Partial<TextProps> | undefined = isIOS ? { variation: 'h6', color: iosColors.secondaryLabel } : undefined;

  return <Text ref={ref} accessibilityLiveRegion={props.error ? 'assertive' : undefined} {...iosProps} {...props} />;
});
