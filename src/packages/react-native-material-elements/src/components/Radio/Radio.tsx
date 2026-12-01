import React, { useCallback } from 'react';
import { GestureResponderEvent, View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useThemeRadioConfigSelector } from '../../libraries';
import { RadioProps } from './Radio.types';
import { RadioIOSRow } from './RadioIOSRow';
import { RadioMaterialRow } from './RadioMaterialRow';
import { styles } from './Radio.styles';
import { useRadioAccessibility } from './useRadioAccessibility';

export * from './Radio.types';
export { RadioCircle } from './RadioCircle';

export const Radio = React.forwardRef<View, RadioProps>(
  (
    {
      style,
      sizeConfig,
      size,
      animationDuration,
      actionType,
      adornmentType,
      onPress,
      label,
      labelProps,
      descriptionProps,
      activeColor,
      labelContainerStyles,
      description,
      radioItem,
      radioItemContainerStyles,
      baseButtonStyles,
      adornment,
      adornmentContainerStyles,
      dividerProps,
      radioBaseButtonTestId,
      showDivider = false,
      disabled = false,
      isActive = false,
      variant,
      design,
      radioItemTestId = 'radio-item-test-id',
      accessibilityLabel,
      accessibilityState,
      ...props
    },
    ref,
  ) => {
    const resolvedDesign = useDesign(design);
    const isIOS = resolvedDesign === 'ios';
    const radioThemeConfig = useThemeRadioConfigSelector();
    const { getStyleFromProps } = useRestyle(props);

    const { sizeConfig: themeSizeConfig = sizeConfig } = radioThemeConfig || {};

    const accessibilityProps = useRadioAccessibility({
      label,
      description,
      isActive,
      disabled,
      accessibilityLabel,
      accessibilityState,
    });

    const radioOnPressHandler = useCallback(
      (event: GestureResponderEvent) => {
        if (onPress) {
          onPress(event);
        }
      },
      [onPress],
    );

    if (isIOS) {
      return (
        <RadioIOSRow
          ref={ref}
          rootStyle={[styles.radioRootContainer, styles.iosRoot, radioThemeConfig?.style, getStyleFromProps(), style]}
          accessibilityProps={accessibilityProps}
          onPress={radioOnPressHandler}
          label={label}
          labelProps={labelProps}
          descriptionProps={descriptionProps}
          activeColor={activeColor}
          labelContainerStyles={labelContainerStyles}
          description={description}
          radioItem={radioItem}
          radioItemContainerStyles={radioItemContainerStyles}
          baseButtonStyles={baseButtonStyles}
          adornment={adornment}
          adornmentContainerStyles={adornmentContainerStyles}
          dividerProps={dividerProps}
          radioBaseButtonTestId={radioBaseButtonTestId}
          showDivider={showDivider}
          disabled={disabled}
          isActive={isActive}
          variant={variant}
          radioItemTestId={radioItemTestId}
          {...props}
        />
      );
    }

    return (
      <RadioMaterialRow
        ref={ref}
        rootStyle={[styles.radioRootContainer, radioThemeConfig?.style, getStyleFromProps(), style]}
        accessibilityProps={accessibilityProps}
        onPress={radioOnPressHandler}
        label={label}
        labelProps={labelProps}
        descriptionProps={descriptionProps}
        activeColor={activeColor}
        labelContainerStyles={labelContainerStyles}
        description={description}
        radioItem={radioItem}
        radioItemContainerStyles={radioItemContainerStyles}
        baseButtonStyles={baseButtonStyles}
        adornment={adornment}
        adornmentContainerStyles={adornmentContainerStyles}
        dividerProps={dividerProps}
        radioBaseButtonTestId={radioBaseButtonTestId}
        showDivider={showDivider}
        disabled={disabled}
        isActive={isActive}
        variant={variant}
        radioItemTestId={radioItemTestId}
        size={size}
        sizeConfig={themeSizeConfig}
        animationDuration={animationDuration}
        actionType={actionType}
        adornmentType={adornmentType}
        design={resolvedDesign}
        {...props}
      />
    );
  },
);

Radio.displayName = 'Radio';
