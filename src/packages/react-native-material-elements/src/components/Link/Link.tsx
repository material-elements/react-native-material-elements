import React, { useCallback, useState } from 'react';
import { GestureResponderEvent, Linking, Text as RnText } from 'react-native';
import { getIOSVariantColor } from '../Button/Button.styles';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { getVariant } from '../../utils';
import { Text } from '../Typography';
import { styles } from './Link.styles';
import { LinkProps } from './Link.types';

const MATERIAL_PRESSED_OPACITY = 0.7;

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
    const [pressed, setPressed] = useState(false);
    const pressable = !disabled && Boolean(onPress || href);

    const linkColor = color ?? (isIOS ? getIOSVariantColor(variant, iosColors) : getVariant({ variant, colors }));

    const handlePress = useCallback(
      async (event: GestureResponderEvent) => {
        if (onPress) {
          onPress(event);
          return;
        }
        try {
          await Linking.openURL(href as string);
        } catch (error) {
          onOpenError?.(error);
        }
      },
      [onPress, href, onOpenError],
    );

    const handlePressIn = useCallback(
      (event: GestureResponderEvent) => {
        setPressed(true);
        onPressIn?.(event);
      },
      [onPressIn],
    );

    const handlePressOut = useCallback(
      (event: GestureResponderEvent) => {
        setPressed(false);
        onPressOut?.(event);
      },
      [onPressOut],
    );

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
        style={[
          (underline ?? !isIOS) && [styles.underline, { textDecorationColor: linkColor }],
          pressable && pressed && { opacity: isIOS ? IOS_PRESSED_OPACITY : MATERIAL_PRESSED_OPACITY },
          style,
        ]}
        {...props}>
        {children}
      </Text>
    );
  },
);

Link.displayName = 'Link';
