import { ColorValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, IOS_DISABLED_OPACITY, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { getVariant } from '../../utils';
import { getIOSVariantColor } from '../Button/Button.styles';
import { PaginationItemStylesProps } from './Pagination.types';

export const styles = StyleSheet.create({
  paginationContainer: {
    padding: 5,
    paddingHorizontal: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
  },
  paginationItem: {
    minWidth: 30,
    minHeight: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});

export const paginationItemStyles = ({
  color,
  isActive,
  colors,
  shape,
  variant,
  disabled,
  themeColorScheme,
}: PaginationItemStylesProps): ViewStyle => {
  const backgroundCl = getVariant({ variant: color, colors, config: themeColorScheme }) as string;

  const backgroundColorInterpolation = isActive.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', backgroundCl],
  });

  const baseStyles: ViewStyle = {
    borderWidth: variant === 'outlined' ? 0.8 : 0,
    borderColor: variant === 'outlined' ? colors.gray[200] : 'transparent',
    borderRadius: shape === 'circular' ? 100 : 5,
    opacity: disabled ? 0.4 : 1,
    backgroundColor: backgroundColorInterpolation as unknown as ColorValue,
  };
  return baseStyles;
};

type IOSPaginationItemStylesProps = Pick<PaginationItemStylesProps, 'color' | 'isActive' | 'shape' | 'variant' | 'disabled'> & {
  iosColors: IOSColors;
};

export const iosPaginationItemStyles = ({
  color,
  isActive,
  iosColors,
  shape,
  variant,
  disabled,
}: IOSPaginationItemStylesProps): ViewStyle => ({
  minWidth: 32,
  minHeight: 32,
  borderWidth: variant === 'outlined' ? 1 : 0,
  borderColor: variant === 'outlined' ? iosColors.separator : 'transparent',
  borderRadius: shape === 'rounded' ? iosRadius.sm : iosRadius.pill,
  opacity: disabled ? IOS_DISABLED_OPACITY : 1,
  backgroundColor: isActive.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', getIOSVariantColor(color, iosColors)],
  }) as unknown as ColorValue,
});

export const iosPaginationItemLabelStyles = ({
  color,
  iosColors,
  active,
}: Pick<IOSPaginationItemStylesProps, 'color' | 'iosColors'> & { active?: boolean }): TextStyle => ({
  color: active ? iosColors.white : getIOSVariantColor(color, iosColors),
  fontSize: iosFont.body,
  fontWeight: active ? '600' : '400',
  fontFamily: iosFontFamily,
});
