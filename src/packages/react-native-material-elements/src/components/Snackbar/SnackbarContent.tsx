import React, { useMemo } from 'react';
import { GestureResponderEvent, Image, StyleSheet, View } from 'react-native';
import { Design, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Button } from '../Button';
import { Text } from '../Typography';
import {
  iosSnackbarActionLabelStyles,
  iosSnackbarContainerStyles,
  iosSnackbarLabelStyles,
  snackbarContainerStyles,
  snackBarLabelStyles,
  styles,
} from './Snackbar.styles';
import { SnackbarProperties, SnackbarProps } from './Snackbar.types';
import { resolveAdornmentSource, resolveMessage } from './Snackbar.utils';

type SnackbarAdornmentProps = Pick<
  SnackbarProps,
  'successImageSource' | 'failureImageSource' | 'InfoImageSource' | 'warningImageSource'
> & { config: SnackbarProperties };

const SnackbarAdornment = ({ config, ...imageOverrides }: SnackbarAdornmentProps) => {
  if (config.hideAdornment) {
    return null;
  }

  const child = config.startAdornment ? (
    config.startAdornment
  ) : (
    <Image source={resolveAdornmentSource(config.type, imageOverrides)} style={styles.icon} />
  );

  return <View style={[styles.adornment]}>{child}</View>;
};

interface SnackbarMessageProps extends Pick<SnackbarProps, 'labelStyle' | 'messageMaxLength'> {
  config: SnackbarProperties;
  design: Design;
}

const SnackbarMessage = ({ config, design, labelStyle, messageMaxLength }: SnackbarMessageProps) => {
  const iosColors = useIOSColors();
  const labelBaseStyle = useMemo(() => snackBarLabelStyles({ variant: config.variant }), [config.variant]);

  return (
    <Text
      variation="h5"
      mode="light"
      design={design}
      style={StyleSheet.flatten([design === 'ios' ? iosSnackbarLabelStyles(iosColors) : labelBaseStyle, labelStyle])}>
      {resolveMessage(config, messageMaxLength)}
    </Text>
  );
};

interface SnackbarActionProps extends Pick<SnackbarProps, 'snackbarOptionContainerStyles' | 'actionButtonProps'> {
  config: SnackbarProperties;
  design: Design;
  onPress: (event: GestureResponderEvent) => void;
}

const SnackbarAction = ({ config, design, snackbarOptionContainerStyles, actionButtonProps, onPress }: SnackbarActionProps) => {
  const iosColors = useIOSColors();

  return (
    <View style={StyleSheet.flatten([styles.snackbarOptionContainer, snackbarOptionContainerStyles])}>
      <Button
        variation="text"
        design={design}
        label={config.actionButtonLabel ?? 'HIDE'}
        onPress={onPress}
        labelStyles={design === 'ios' ? iosSnackbarActionLabelStyles(iosColors) : styles.buttonLabel}
        style={StyleSheet.flatten([config.actionButtonStyles, styles.actionButtonContainer])}
        {...actionButtonProps}>
        {config.actionButtonItem}
      </Button>
    </View>
  );
};

export interface SnackbarContentProps
  extends Pick<
    SnackbarProps,
    | 'snackBarStyle'
    | 'snackbarLabelContainerStyles'
    | 'labelStyle'
    | 'snackbarOptionContainerStyles'
    | 'disableLabelContainerPadding'
    | 'successImageSource'
    | 'failureImageSource'
    | 'InfoImageSource'
    | 'warningImageSource'
    | 'actionButtonProps'
    | 'messageMaxLength'
  > {
  config: SnackbarProperties;
  design: Design;
  onActionPress: (event: GestureResponderEvent) => void;
}

export const SnackbarContent = ({
  config,
  design,
  snackBarStyle,
  snackbarLabelContainerStyles,
  labelStyle,
  snackbarOptionContainerStyles,
  disableLabelContainerPadding,
  successImageSource,
  failureImageSource,
  InfoImageSource,
  warningImageSource,
  actionButtonProps,
  messageMaxLength,
  onActionPress,
}: SnackbarContentProps) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const containerStyle =
    design === 'ios'
      ? iosSnackbarContainerStyles(iosColors)
      : snackbarContainerStyles({ colors: themeColors, variant: config.variant });

  return (
    <View
      accessible={!config.showActionButton}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      style={StyleSheet.flatten([styles.snackbar, containerStyle, snackBarStyle])}>
      <View style={styles.snackbarLabelWrapper}>
        <SnackbarAdornment
          config={config}
          successImageSource={successImageSource}
          failureImageSource={failureImageSource}
          InfoImageSource={InfoImageSource}
          warningImageSource={warningImageSource}
        />
        <View
          style={StyleSheet.flatten([
            styles.snackbarLabelContainer,
            snackbarLabelContainerStyles,
            { paddingStart: disableLabelContainerPadding ? 0 : 10 },
          ])}>
          {Boolean(config.message) && (
            <SnackbarMessage config={config} design={design} labelStyle={labelStyle} messageMaxLength={messageMaxLength} />
          )}
        </View>
      </View>
      {config.showActionButton && (
        <SnackbarAction
          config={config}
          design={design}
          snackbarOptionContainerStyles={snackbarOptionContainerStyles}
          actionButtonProps={actionButtonProps}
          onPress={onActionPress}
        />
      )}
    </View>
  );
};
