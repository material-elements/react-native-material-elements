import { useMemo } from 'react';
import { useIOSColors, useThemeButtonConfigSelector, useThemeColorsSelector } from '../../libraries';
import { merge } from '../../utils';
import { getButtonStyles, getIOSButtonStyles } from './Button.styles';
import { ButtonProps } from './Button.types';
import { EMPTY_BUTTON_THEME_CONFIG, ResolvedButtonProps } from './Button.utils';

export const useButtonThemeConfig = () => useThemeButtonConfigSelector() ?? EMPTY_BUTTON_THEME_CONFIG;

type BaseButtonPropsOptions = Pick<ButtonProps, 'disableRipple' | 'rippleEdge' | 'rippleProps' | 'buttonContainerStyle'>;

export const useButtonBaseProps = ({ disableRipple, rippleEdge, rippleProps, buttonContainerStyle }: BaseButtonPropsOptions) => {
  const config = useButtonThemeConfig();
  const themeRippleProps = config.rippleProps;
  const mergedRippleProps = useMemo(() => merge(themeRippleProps, rippleProps), [themeRippleProps, rippleProps]);

  return {
    disableRipple: disableRipple ?? config.disableRipple,
    rippleEdge: rippleEdge ?? config.rippleEdge,
    rippleProps: mergedRippleProps,
    buttonContainerStyle: [config.buttonContainerStyle, buttonContainerStyle],
  };
};

type ButtonStyleOptions = Pick<
  ResolvedButtonProps,
  'variation' | 'buttonColor' | 'square' | 'overrideRootSquareConfig' | 'size'
> &
  Pick<ButtonProps, 'disabled' | 'backgroundColor' | 'sizeConfig'> & { isIOS: boolean };

export const useButtonStyles = ({
  variation,
  buttonColor,
  square,
  overrideRootSquareConfig,
  size,
  disabled,
  backgroundColor,
  sizeConfig,
  isIOS,
}: ButtonStyleOptions) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const { square: themeSquare, sizeConfig: themeSizeConfig } = useButtonThemeConfig();

  return useMemo(() => {
    const params = {
      variation,
      disabled,
      buttonColor,
      square: overrideRootSquareConfig ? square : themeSquare ?? square,
      backgroundColor,
      size,
      sizeConfig: themeSizeConfig ?? sizeConfig,
    };

    return isIOS ? getIOSButtonStyles({ colors: iosColors, ...params }) : getButtonStyles({ themeColors, ...params });
  }, [
    overrideRootSquareConfig,
    themeColors,
    variation,
    disabled,
    buttonColor,
    square,
    themeSquare,
    backgroundColor,
    size,
    sizeConfig,
    themeSizeConfig,
    isIOS,
    iosColors,
  ]);
};
