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

type ThemeColors = ReturnType<typeof useThemeColorsSelector>;
type RadioThemeColors = NonNullable<ReturnType<typeof useThemeRadioConfigSelector>>['colors'];

const getFallbackCheckColor = (
  variant: RadioProps['variant'],
  colors: ThemeColors,
  config: RadioThemeColors,
  defaultColor: string,
) => (variant ? (getVariant({ variant, colors, config }) as string) : defaultColor);

type RadioIOSContentProps = Pick<
  RadioProps,
  'label' | 'description' | 'labelProps' | 'descriptionProps' | 'labelContainerStyles' | 'adornment' | 'adornmentContainerStyles'
>;

const RadioIOSContent = ({
  label,
  description,
  labelProps,
  descriptionProps,
  labelContainerStyles,
  adornment,
  adornmentContainerStyles,
}: RadioIOSContentProps) => {
  const iosColors = useIOSColors();
  const radioThemeConfig = useThemeRadioConfigSelector();
  const hasLabel = !!label || !!description;

  return (
    <View style={styles.iosContent}>
      {adornment ? <View style={[adornmentContainerStyles]}>{adornment}</View> : null}
      {!adornment && hasLabel && (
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
      )}
    </View>
  );
};

type RadioIOSCheckProps = Pick<RadioProps, 'radioItem' | 'radioItemContainerStyles' | 'radioItemTestId'> & {
  isActive?: boolean;
  checkColor: string;
};

const RadioIOSCheck = ({ isActive, radioItem, radioItemContainerStyles, checkColor, radioItemTestId }: RadioIOSCheckProps) => {
  const radioThemeConfig = useThemeRadioConfigSelector();

  return (
    <View style={styles.iosCheckContainer}>
      {isActive && !!radioItem && (
        <View style={[radioThemeConfig?.radioItemContainerStyles, radioItemContainerStyles]}>{radioItem}</View>
      )}
      {isActive && !radioItem && <View style={[styles.iosCheckMark, { borderColor: checkColor }]} testID={radioItemTestId} />}
    </View>
  );
};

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

    const checkColor = activeColor ?? getFallbackCheckColor(variant, themeColors, radioThemeConfig?.colors, iosColors.blue);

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
          <RadioIOSContent
            label={label}
            description={description}
            labelProps={labelProps}
            descriptionProps={descriptionProps}
            labelContainerStyles={labelContainerStyles}
            adornment={adornment}
            adornmentContainerStyles={adornmentContainerStyles}
          />
          <RadioIOSCheck
            isActive={isActive}
            radioItem={radioItem}
            radioItemContainerStyles={radioItemContainerStyles}
            checkColor={checkColor}
            radioItemTestId={radioItemTestId}
          />
        </BaseButton>
        {showDivider && <View style={[styles.iosSeparator, { backgroundColor: iosColors.separator }, dividerProps?.style]} />}
      </View>
    );
  },
);

RadioIOSRow.displayName = 'RadioIOSRow';
