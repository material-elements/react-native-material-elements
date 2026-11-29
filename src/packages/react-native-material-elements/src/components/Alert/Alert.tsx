import React, { useMemo } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Button } from '../Button';
import { Text } from '../Typography';
import { getAlertContainerStyles, getAlertTitleStyles, getIOSAlertStyles } from './utils';
import { AlertProps } from './Alert.types';

export const Alert = React.forwardRef<View, AlertProps>(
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
      design: designProp,
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const colorScheme = useColorScheme();
    const design = useDesign(designProp);
    const iosColors = useIOSColors();

    const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({
      startIcon,
      endIcon,
    });

    useAnnounceForAccessibility([title, subTitle].filter(Boolean).join('. '));

    const alertContainerStyles = useMemo(() => {
      return getAlertContainerStyles({ colors: themeColors, variant, variation, colorScheme });
    }, [themeColors, variant, variation, colorScheme]);

    const titleS = useMemo(() => {
      return getAlertTitleStyles({ variant, variation, colorScheme, colors: themeColors });
    }, [variant, variation, colorScheme, themeColors]);

    if (design === 'ios') {
      const iosStyles = getIOSAlertStyles(iosColors);
      // The action is a plain full-width text button, the preferred (bold) one in iOS.
      const iosAction =
        React.isValidElement<React.ComponentProps<typeof Button>>(action) && action.type === Button
          ? React.cloneElement(action, {
              design,
              variation: action.props.variation ?? 'text',
              labelStyles: { fontWeight: '600', ...action.props.labelStyles },
            })
          : action;

      return (
        <Box ref={ref} style={[iosStyles.container, style]} accessibilityRole="alert" accessibilityLiveRegion="polite" {...props}>
          <View style={iosStyles.content}>
            {startIcon ? <View style={[styles.iosIconContainer, startIconContainerStyles]}>{startThemedIcon}</View> : null}
            {title ? (
              <Text mode="light" design={design} maxLength={titleMixLength} style={[iosStyles.title, titleStyles]}>
                {title}
              </Text>
            ) : null}
            {subTitle ? (
              <Text mode="light" design={design} maxLength={titleMixLength} style={[iosStyles.subTitle, subTitleStyles]}>
                {subTitle}
              </Text>
            ) : null}
            {endIcon ? <View style={[styles.iosIconContainer, endIconContainerStyles]}>{endThemedIcon}</View> : null}
          </View>
          {action ? <View style={iosStyles.action}>{iosAction}</View> : null}
        </Box>
      );
    }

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
  iosIconContainer: {
    paddingVertical: 4,
  },
});
