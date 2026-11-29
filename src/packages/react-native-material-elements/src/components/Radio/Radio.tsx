import React, { useCallback } from 'react';
import { GestureResponderEvent, View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useThemeRadioConfigSelector } from '../../libraries';
import { BaseButton } from '../Button';
import { Divider } from '../Divider';
import { RadioProps } from './Radio.types';
import { RadioAdornment } from './RadioAdornment';
import { RadioCircle } from './RadioCircle';
import { RadioIOSRow } from './RadioIOSRow';
import { RadioOutline } from './RadioOutline';
import { styles } from './Radio.styles';
import { useRadioAccessibility } from './useRadioAccessibility';

export * from './Radio.types';
export { RadioCircle } from './RadioCircle';

export const Radio = React.forwardRef<View, RadioProps>(
  (
    {
      style,
      sizeConfig,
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
      size = 'medium',
      isActive = false,
      animationDuration = 100,
      variant,
      design,
      actionType = 'element',
      adornmentType = 'end',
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

    const adornmentOnPressHandler = useCallback(
      (event: GestureResponderEvent) => {
        if (actionType === 'root') {
          radioOnPressHandler(event);
        }
      },
      [actionType, radioOnPressHandler],
    );

    const adornmentElement = (
      <RadioAdornment
        label={label}
        description={description}
        adornment={adornment}
        adornmentContainerStyles={adornmentContainerStyles}
        labelContainerStyles={labelContainerStyles}
        themeLabelContainerStyles={radioThemeConfig?.labelContainerStyles}
        labelProps={labelProps}
        descriptionProps={descriptionProps}
        design={resolvedDesign}
        onPress={adornmentOnPressHandler}
      />
    );

    const dividerElement = showDivider && (
      <View>
        <Divider orientation="vertical" variant="middle" variantSpacing={10} {...dividerProps} />
      </View>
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
      <View ref={ref} style={[styles.radioRootContainer, radioThemeConfig?.style, getStyleFromProps(), style]} {...props}>
        {adornmentType === 'start' && (
          <React.Fragment>
            {adornmentElement}
            {dividerElement}
          </React.Fragment>
        )}
        <View style={[styles.baseButtonContainer]}>
          <BaseButton
            onPress={radioOnPressHandler}
            disabled={disabled}
            disableRipple={true}
            style={[styles.baseButton, radioThemeConfig?.baseButtonStyles, baseButtonStyles]}
            disableScaleAnimation={true}
            testID={radioBaseButtonTestId}
            {...accessibilityProps}>
            <RadioOutline isActive={isActive} animationDuration={animationDuration}>
              {radioItem ? (
                <View style={[styles.radioItemContainer, radioThemeConfig?.radioItemContainerStyles, radioItemContainerStyles]}>
                  {isActive ? radioItem : null}
                </View>
              ) : (
                <RadioCircle
                  isActive={isActive}
                  variant={variant ?? 'info'}
                  animationDuration={animationDuration}
                  size={size}
                  sizeConfig={themeSizeConfig}
                  activeColor={activeColor}
                  testID={radioItemTestId}
                />
              )}
            </RadioOutline>
          </BaseButton>
        </View>
        {adornmentType === 'end' && (
          <React.Fragment>
            {dividerElement}
            {adornmentElement}
          </React.Fragment>
        )}
      </View>
    );
  },
);

Radio.displayName = 'Radio';
