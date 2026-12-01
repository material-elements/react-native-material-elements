import React, { useCallback, useState } from 'react';
import { Animated, GestureResponderEvent, LayoutChangeEvent, LayoutRectangle, StyleSheet } from 'react-native';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { useDesign } from '../../libraries';
import { snackbarRootContainerStyle, styles } from './Snackbar.styles';
import { SnackbarProperties, SnackbarProps } from './Snackbar.types';
import { SnackbarContent } from './SnackbarContent';
import { useSnackbarAnimation } from './useSnackbarAnimation';
import { useSnackbarEvents } from './useSnackbarEvents';

export * from './Snackbar.types';

export const Snackbar: React.FC<SnackbarProps> = ({
  style,
  onLayout,
  design: designProp,
  position = 'bottom',
  horizontal = 'left',
  extraSpace = 0,
  autoHide = false,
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
  ...props
}) => {
  const design = useDesign(designProp);
  const [visible, setVisible] = useState<boolean>(false);
  const [snackbarConfig, setSnackbarConfig] = useState<SnackbarProperties | null>(null);
  const [snackbarRootRectangle, setSnackbarRootRectangle] = useState<LayoutRectangle | null>(null);

  useAnnounceForAccessibility(snackbarConfig?.message, visible);

  const handleHidden = useCallback(() => {
    setSnackbarConfig(null);
    setVisible(false);
  }, []);

  const { opacityValue, translateY, startAnimation, hideAnimation } = useSnackbarAnimation({
    position,
    extraSpace,
    rootHeight: snackbarRootRectangle?.height,
    autoHide,
    configAutoHide: snackbarConfig?.autoHide,
    onHidden: handleHidden,
  });

  const handleShow = useCallback(
    (config: SnackbarProperties) => {
      setSnackbarConfig(config);
      setVisible(true);
      startAnimation();
    },
    [startAnimation],
  );

  useSnackbarEvents(handleShow, hideAnimation);

  const snackbarRootContainerOnLayout = (event: LayoutChangeEvent) => {
    onLayout?.(event);
    setSnackbarRootRectangle(event.nativeEvent.layout);
  };

  const actionButtonOnPressHandler = useCallback(
    (event: GestureResponderEvent) => {
      if (snackbarConfig?.shouldHideWhenClickedOnActionButton) {
        hideAnimation();
      }

      if (typeof snackbarConfig?.actionButtonOnPress === 'function') {
        snackbarConfig.actionButtonOnPress(event);
      }
    },
    [hideAnimation, snackbarConfig],
  );

  if (!visible || !snackbarConfig) {
    return null;
  }

  return (
    <Animated.View
      style={StyleSheet.flatten([
        styles.snackbarRootContainer,
        snackbarRootContainerStyle({ horizontal, opacityValue, translateY }),
        style,
      ])}
      onLayout={snackbarRootContainerOnLayout}
      pointerEvents="box-none"
      {...props}>
      <SnackbarContent
        config={snackbarConfig}
        design={design}
        snackBarStyle={snackBarStyle}
        snackbarLabelContainerStyles={snackbarLabelContainerStyles}
        labelStyle={labelStyle}
        snackbarOptionContainerStyles={snackbarOptionContainerStyles}
        disableLabelContainerPadding={disableLabelContainerPadding}
        successImageSource={successImageSource}
        failureImageSource={failureImageSource}
        InfoImageSource={InfoImageSource}
        warningImageSource={warningImageSource}
        actionButtonProps={actionButtonProps}
        messageMaxLength={messageMaxLength}
        onActionPress={actionButtonOnPressHandler}
      />
    </Animated.View>
  );
};
