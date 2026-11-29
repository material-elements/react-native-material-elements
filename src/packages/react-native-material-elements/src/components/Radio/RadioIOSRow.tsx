import React from 'react';
import { AccessibilityProps, StyleSheet, View } from 'react-native';
import { IOS_DISABLED_OPACITY, useIOSColors, useThemeColorsSelector, useThemeRadioConfigSelector } from '../../libraries';
import { getVariant } from '../../utils';
import { BaseButton } from '../Button';
import { RadioProps } from './Radio.types';
import { RadioLabel } from './RadioLabel';
import { styles } from './Radio.styles';

export interface RadioIOSRowProps
  extends Omit<
    RadioProps,
    | 'size'
    | 'sizeConfig'
    | 'design'
    | 'actionType'
    | 'adornmentType'
    | 'animationDuration'
    | 'accessibilityLabel'
    | 'accessibilityState'
  > {
  accessibilityProps: AccessibilityProps;
  rootStyle: RadioProps['style'];
}

export const RadioIOSRow = React.forwardRef<View, RadioIOSRowProps>(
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
      showDivider,
      disabled,
      isActive,
      variant,
      radioItemTestId,
      ...props
    },
    ref,
  ) => {
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const radioThemeConfig = useThemeRadioConfigSelector();

    const checkColor =
      activeColor ??
      (variant ? (getVariant({ variant, colors: themeColors, config: radioThemeConfig?.colors }) as string) : iosColors.blue);

    return (
      <View ref={ref} style={rootStyle} {...props}>
        <BaseButton
          design="ios"
          fullWidth
          onPress={onPress}
          disabled={disabled}
          style={[
            styles.iosRow,
            disabled && { opacity: IOS_DISABLED_OPACITY },
            radioThemeConfig?.baseButtonStyles,
            baseButtonStyles,
          ]}
          testID={radioBaseButtonTestId}
          {...accessibilityProps}>
          <View style={styles.iosContent}>
            {adornment ? (
              <View style={[adornmentContainerStyles]}>{adornment}</View>
            ) : (
              (label || description) && (
                <RadioLabel
                  label={label}
                  description={description}
                  labelProps={labelProps}
                  descriptionProps={descriptionProps}
                  design="ios"
                  labelVariation="body1"
                  descriptionColor={iosColors.secondaryLabel}
                  containerStyle={StyleSheet.flatten([radioThemeConfig?.labelContainerStyles, labelContainerStyles])}
                />
              )
            )}
          </View>
          <View style={styles.iosCheckContainer}>
            {isActive &&
              (radioItem ? (
                <View style={[radioThemeConfig?.radioItemContainerStyles, radioItemContainerStyles]}>{radioItem}</View>
              ) : (
                <View style={[styles.iosCheckMark, { borderColor: checkColor }]} testID={radioItemTestId} />
              ))}
          </View>
        </BaseButton>
        {showDivider && <View style={[styles.iosSeparator, { backgroundColor: iosColors.separator }, dividerProps?.style]} />}
      </View>
    );
  },
);

RadioIOSRow.displayName = 'RadioIOSRow';
