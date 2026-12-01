import React from 'react';
import { View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { BaseButton } from './BaseButton';
import { styles } from './Button.styles';
import { ButtonProps } from './Button.types';
import {
  getButtonAccessibilityLabel,
  getButtonContainerStyle,
  getButtonLabelStyle,
  getButtonTextColor,
  getLoadingIndicatorColor,
  resolveButtonProps,
} from './Button.utils';
import { ButtonEndAdornment, ButtonLabel, ButtonLoader, ButtonStartAdornment } from './ButtonContent';
import { useButtonBaseProps, useButtonStyles, useButtonThemeConfig } from './useButton';

export const Button = React.forwardRef<View, ButtonProps>((props, ref) => {
  const {
    children,
    style,
    disabled,
    loading,
    label,
    labelStyles,
    labelColor,
    disableRipple,
    disableScaleAnimation,
    scaleAnimationValue,
    buttonContainerStyle,
    rippleEdge,
    rippleProps,
    sx,
    backgroundColor,
    startIcon,
    endIcon,
    loadingIndicatorColor,
    loadingIndicatorVariant,
    switchSpinnerMode,
    loadingIndicatorSize,
    size,
    sizeConfig,
    buttonColor,
    variation,
    loaderTestId,
    square,
    overrideRootSquareConfig,
    design,
    startIconContainerStyles,
    endIconContainerStyles,
    accessibilityLabel,
    accessibilityState,
    ...rest
  } = resolveButtonProps(props);

  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const config = useButtonThemeConfig();
  const isIOS = useDesign(design) === 'ios';
  const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({ startIcon, endIcon });

  const baseProps = useButtonBaseProps({ disableRipple, rippleEdge, rippleProps, buttonContainerStyle });
  const buttonStyles = useButtonStyles({
    variation,
    buttonColor,
    square,
    overrideRootSquareConfig,
    size,
    disabled,
    backgroundColor,
    sizeConfig,
    isIOS,
  });

  const colorParams = { buttonColor, variation, themeColors, iosColors, isIOS };

  return (
    <BaseButton
      disabled={loading || disabled}
      design={design}
      style={[styles.buttonStyles, buttonStyles, getButtonContainerStyle(config, variation, style)]}
      disableScaleAnimation={disableScaleAnimation}
      scaleAnimationValue={scaleAnimationValue}
      sx={sx}
      ref={ref}
      accessibilityLabel={getButtonAccessibilityLabel(accessibilityLabel, label, children)}
      accessibilityState={{ busy: !!loading, ...accessibilityState }}
      {...baseProps}
      {...rest}>
      <ButtonStartAdornment
        icon={startThemedIcon}
        loading={loading}
        containerStyle={startIconContainerStyles}
        loader={
          <ButtonLoader
            loadingIndicatorVariant={loadingIndicatorVariant}
            switchSpinnerMode={switchSpinnerMode}
            loadingIndicatorSize={loadingIndicatorSize}
            color={getLoadingIndicatorColor({ ...colorParams, loadingIndicatorColor })}
            testID={loaderTestId}
          />
        }
      />
      {children || (
        <ButtonLabel
          label={label}
          color={getButtonTextColor({ ...colorParams, labelColor, config })}
          labelStyle={getButtonLabelStyle({ config, variation, size, sizeConfig, isIOS, startIcon, endIcon, labelStyles })}
        />
      )}
      <ButtonEndAdornment icon={endThemedIcon} containerStyle={endIconContainerStyles} />
    </BaseButton>
  );
});

Button.displayName = 'Button';
