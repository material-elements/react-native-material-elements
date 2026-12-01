import React, { useCallback } from 'react';
import { AccessibilityProps, GestureResponderEvent, View } from 'react-native';
import { useThemeRadioConfigSelector } from '../../libraries';
import { BaseButton } from '../Button';
import { Divider } from '../Divider';
import { RadioProps } from './Radio.types';
import { RadioAdornment } from './RadioAdornment';
import { RadioCircle } from './RadioCircle';
import { RadioOutline } from './RadioOutline';
import { styles } from './Radio.styles';

export interface RadioMaterialRowProps extends Omit<RadioProps, 'accessibilityLabel' | 'accessibilityState'> {
  accessibilityProps: AccessibilityProps;
  rootStyle: RadioProps['style'];
}

type RadioMaterialItemProps = Pick<
  RadioProps,
  'radioItem' | 'radioItemContainerStyles' | 'variant' | 'size' | 'sizeConfig' | 'activeColor' | 'radioItemTestId'
> & {
  isActive: boolean;
  animationDuration: number;
};

const RadioMaterialItem = ({
  radioItem,
  radioItemContainerStyles,
  isActive,
  variant,
  animationDuration,
  size,
  sizeConfig,
  activeColor,
  radioItemTestId,
}: RadioMaterialItemProps) => {
  const radioThemeConfig = useThemeRadioConfigSelector();

  return (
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
          sizeConfig={sizeConfig}
          activeColor={activeColor}
          testID={radioItemTestId}
        />
      )}
    </RadioOutline>
  );
};

export const RadioMaterialRow = React.forwardRef<View, RadioMaterialRowProps>(
  (
    {
      rootStyle,
      accessibilityProps,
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
      sizeConfig,
      design,
      variant,
      radioItemTestId,
      showDivider = false,
      disabled = false,
      size = 'medium',
      isActive = false,
      animationDuration = 100,
      actionType = 'element',
      adornmentType = 'end',
      ...props
    },
    ref,
  ) => {
    const radioThemeConfig = useThemeRadioConfigSelector();

    const adornmentOnPressHandler = useCallback(
      (event: GestureResponderEvent) => {
        if (actionType === 'root') {
          onPress?.(event);
        }
      },
      [actionType, onPress],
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
        design={design ?? 'material'}
        onPress={adornmentOnPressHandler}
      />
    );

    const dividerElement = showDivider && (
      <View>
        <Divider orientation="vertical" variant="middle" variantSpacing={10} {...dividerProps} />
      </View>
    );

    return (
      <View ref={ref} style={rootStyle} {...props}>
        {adornmentType === 'start' && (
          <React.Fragment>
            {adornmentElement}
            {dividerElement}
          </React.Fragment>
        )}
        <View style={[styles.baseButtonContainer]}>
          <BaseButton
            onPress={onPress}
            disabled={disabled}
            disableRipple={true}
            style={[styles.baseButton, radioThemeConfig?.baseButtonStyles, baseButtonStyles]}
            disableScaleAnimation={true}
            testID={radioBaseButtonTestId}
            {...accessibilityProps}>
            <RadioMaterialItem
              radioItem={radioItem}
              radioItemContainerStyles={radioItemContainerStyles}
              isActive={isActive}
              variant={variant}
              animationDuration={animationDuration}
              size={size}
              sizeConfig={sizeConfig}
              activeColor={activeColor}
              radioItemTestId={radioItemTestId}
            />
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

RadioMaterialRow.displayName = 'RadioMaterialRow';
