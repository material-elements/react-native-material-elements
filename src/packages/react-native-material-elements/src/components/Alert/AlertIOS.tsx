import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useIOSColors } from '../../libraries';
import { Box } from '../Box';
import { Button } from '../Button';
import { Text } from '../Typography';
import { AlertProps } from './Alert.types';
import { getIOSAlertStyles } from './utils';

// The action is a plain full-width text button, the preferred (bold) one in iOS.
const getIOSAction = (action: React.ReactNode, design: AlertProps['design']) =>
  React.isValidElement<React.ComponentProps<typeof Button>>(action) && action.type === Button
    ? React.cloneElement(action, {
        design,
        variation: action.props.variation ?? 'text',
        labelStyles: { fontWeight: '600', ...action.props.labelStyles },
      })
    : action;

export const AlertIOS = React.forwardRef<View, AlertProps>(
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
      design,
      variant: _variant,
      variation: _variation,
      ...props
    },
    ref,
  ) => {
    const iosColors = useIOSColors();
    const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({ startIcon, endIcon });
    const iosStyles = getIOSAlertStyles(iosColors);
    const iosAction = getIOSAction(action, design);

    return (
      <Box ref={ref} style={[iosStyles.container, style]} accessibilityRole="alert" accessibilityLiveRegion="polite" {...props}>
        <View style={iosStyles.content}>
          {startIcon ? <View style={[styles.iconContainer, startIconContainerStyles]}>{startThemedIcon}</View> : null}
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
          {endIcon ? <View style={[styles.iconContainer, endIconContainerStyles]}>{endThemedIcon}</View> : null}
        </View>
        {action ? <View style={iosStyles.action}>{iosAction}</View> : null}
      </Box>
    );
  },
);

AlertIOS.displayName = 'AlertIOS';

const styles = StyleSheet.create({
  iconContainer: {
    paddingVertical: 4,
  },
});
