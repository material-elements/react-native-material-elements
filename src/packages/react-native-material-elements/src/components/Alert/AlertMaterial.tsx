import React, { useMemo } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Text } from '../Typography';
import { AlertProps } from './Alert.types';
import { getAlertContainerStyles, getAlertTitleStyles } from './utils';

export const AlertMaterial = React.forwardRef<View, AlertProps>(
  (
    {
      style,
      title,
      titleStyles,
      action,
      titleMixLength,
      subTitle,
      subTitleStyles,
      startIcon,
      startIconContainerStyles,
      endIcon,
      endIconContainerStyles,
      variant = 'success',
      variation = 'filled',
      design: _design,
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const colorScheme = useColorScheme();
    const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({ startIcon, endIcon });

    const alertContainerStyles = useMemo(
      () => getAlertContainerStyles({ colors: themeColors, variant, variation, colorScheme }),
      [themeColors, variant, variation, colorScheme],
    );

    const titleS = useMemo(
      () => getAlertTitleStyles({ variant, variation, colorScheme, colors: themeColors }),
      [variant, variation, colorScheme, themeColors],
    );

    return (
      <Box
        ref={ref}
        style={[styles.alertContainer, alertContainerStyles, style]}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        {...props}>
        {startIcon ? <View style={[styles.startIconContainer, startIconContainerStyles]}>{startThemedIcon}</View> : null}
        <View style={styles.contentContainer}>
          {title ? (
            <Text mode="light" variation="h5" maxLength={titleMixLength} style={[titleS, titleStyles]}>
              {title}
            </Text>
          ) : null}
          {subTitle ? (
            <Text mode="light" variation="h6" maxLength={titleMixLength} style={[titleS, styles.subTitle, subTitleStyles]}>
              {subTitle}
            </Text>
          ) : null}
        </View>
        {endIcon ? <View style={[styles.endIconContainer, endIconContainerStyles]}>{endThemedIcon}</View> : null}
        {action ? <View style={styles.actionContainer}>{action}</View> : null}
      </Box>
    );
  },
);

AlertMaterial.displayName = 'AlertMaterial';

const styles = StyleSheet.create({
  alertContainer: {
    paddingTop: 4,
    paddingBottom: 4,
    paddingStart: 10,
    paddingEnd: 10,
    minHeight: 30,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
  },
  startIconContainer: {
    paddingEnd: 10,
  },
  endIconContainer: {
    paddingStart: 10,
    paddingEnd: 10,
  },
  contentContainer: {
    flex: 1,
  },
  subTitle: {
    marginTop: 2,
  },
  actionContainer: {
    paddingStart: 5,
  },
});
