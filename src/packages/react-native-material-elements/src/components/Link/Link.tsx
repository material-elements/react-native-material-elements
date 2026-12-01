import React from 'react';
import { Text as RnText } from 'react-native';
import { getIOSVariantColor } from '../Button/Button.styles';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { getVariant } from '../../utils';
import { Text } from '../Typography';
import { getLinkStyles } from './Link.styles';
import { LinkProps } from './Link.types';
import { useLinkPress } from './useLinkPress';

export const Link = React.forwardRef<RnText, LinkProps>(
  (
    {
      children,
      href,
      onPress,
      onOpenError,
      underline,
      variant = 'primary',
      color,
      disabled = false,
      design,
      style,
      onPressIn,
      onPressOut,
      testID = 'link',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const resolvedDesign = useDesign(design);
    const isIOS = resolvedDesign === 'ios';
    const pressable = !disabled && Boolean(onPress || href);
    const linkColor = color ?? (isIOS ? getIOSVariantColor(variant, iosColors) : getVariant({ variant, colors }));
    const { pressed, handlePress, handlePressIn, handlePressOut } = useLinkPress({
      href,
      onPress,
      onOpenError,
      onPressIn,
      onPressOut,
    });

    return (
      <Text
        ref={ref}
        testID={testID}
        design={resolvedDesign}
        color={linkColor}
        disabled={disabled}
        accessibilityRole="link"
        accessibilityState={{ disabled }}
        suppressHighlighting
        onPress={pressable ? handlePress : undefined}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[getLinkStyles({ underline, isIOS, linkColor, active: pressable && pressed }), style]}
        {...props}>
        {children}
      </Text>
    );
  },
);

Link.displayName = 'Link';
