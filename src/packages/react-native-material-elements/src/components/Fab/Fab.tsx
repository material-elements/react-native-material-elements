import React from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { BaseButton } from '../Button/BaseButton';
import { Box } from '../Box';
import { Text } from '../Typography';
import { getFabColors, getLabelStyles, getMetrics, getPositionStyles, getSurfaceStyles, styles } from './Fab.styles';
import { FabProps } from './Fab.types';

const EXTENDED_HORIZONTAL_PADDING = { small: 12, medium: 16, large: 24 };

export const Fab = React.forwardRef<View, FabProps>(
  (
    {
      icon,
      label,
      size = 'medium',
      color = 'primary',
      backgroundColor,
      contentColor,
      position = 'bottomRight',
      offset = 16,
      disabled = false,
      style,
      sx,
      buttonStyle,
      labelStyle,
      design,
      testID = 'fab',
      accessibilityLabel,
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const resolvedDesign = useDesign(design);
    const isIOS = resolvedDesign === 'ios';
    const extended = Boolean(label);
    const metrics = getMetrics(isIOS, size);
    const fabColors = getFabColors({ color, colors, iosColors, isIOS, backgroundColor });
    const content = contentColor ?? fabColors.content;
    const iconNode = typeof icon === 'function' ? icon({ color: content }) : icon;
    const {
      backgroundColor: background,
      borderRadius,
      height,
      minWidth,
      width,
      ...shadow
    } = getSurfaceStyles({
      isIOS,
      disabled,
      extended,
      metrics,
      background: fabColors.background,
    });

    return (
      <Box
        ref={ref}
        testID={`${testID}-container`}
        pointerEvents="box-none"
        sx={sx}
        style={[getPositionStyles(position, offset), style]}>
        <View testID={`${testID}-surface`} style={[styles.surface, { backgroundColor: background, borderRadius, ...shadow }]}>
          <BaseButton
            testID={testID}
            design={resolvedDesign}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? label}
            accessibilityState={{ disabled }}
            style={[
              styles.button,
              { height, minWidth, width, borderRadius },
              extended && { paddingHorizontal: EXTENDED_HORIZONTAL_PADDING[size] },
              buttonStyle,
            ]}
            {...props}>
            {Boolean(iconNode) && (
              <View style={[styles.iconWrapper, { width: metrics.icon, height: metrics.icon }]}>{iconNode}</View>
            )}
            {extended && (
              <Text
                design={resolvedDesign}
                numberOfLines={1}
                style={[getLabelStyles({ isIOS, metrics, color: content }), !!iconNode && styles.label, labelStyle]}>
                {label}
              </Text>
            )}
          </BaseButton>
        </View>
      </Box>
    );
  },
);

Fab.displayName = 'Fab';
