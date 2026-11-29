import { ColorValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { gray, getIOSShadow, IOS_DISABLED_OPACITY, IOSColors, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getVariant, VariantTypes } from '../../utils';
import { getIOSVariantColor } from '../Button/Button.styles';
import { FabPosition, FabSize } from './Fab.types';

type Metrics = { size: number; radius: number; extendedHeight: number; extendedRadius: number; icon: number; font: number };

const MATERIAL_METRICS: Record<FabSize, Metrics> = {
  small: { size: 40, radius: 12, extendedHeight: 40, extendedRadius: 12, icon: 24, font: 14 },
  medium: { size: 56, radius: 16, extendedHeight: 56, extendedRadius: 16, icon: 24, font: 14 },
  large: { size: 96, radius: 28, extendedHeight: 72, extendedRadius: 24, icon: 36, font: 16 },
};

const IOS_METRICS: Record<FabSize, Metrics> = {
  small: { size: 44, radius: 22, extendedHeight: 36, extendedRadius: 18, icon: 24, font: 15 },
  medium: { size: 56, radius: 28, extendedHeight: 50, extendedRadius: 25, icon: 28, font: 17 },
  large: { size: 72, radius: 36, extendedHeight: 60, extendedRadius: 30, icon: 36, font: 20 },
};

export const styles = StyleSheet.create({
  surface: {
    alignSelf: 'flex-start',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginLeft: 8,
  },
});

export const getMetrics = (isIOS: boolean, size: FabSize) => (isIOS ? IOS_METRICS : MATERIAL_METRICS)[size];

export const getPositionStyles = (position: FabPosition, offset: number): ViewStyle => {
  switch (position) {
    case 'bottomRight':
      return { position: 'absolute', bottom: offset, right: offset };
    case 'bottomLeft':
      return { position: 'absolute', bottom: offset, left: offset };
    case 'bottomCenter':
      return { position: 'absolute', bottom: offset, left: 0, right: 0, alignItems: 'center' };
    default:
      return { alignSelf: 'flex-start' };
  }
};

type ColorArgs = { color: VariantTypes; colors: Theme; iosColors: IOSColors; isIOS: boolean; backgroundColor?: ColorValue };

export const getFabColors = ({ color, colors, iosColors, isIOS, backgroundColor }: ColorArgs) => {
  const lightContent = color === 'warning' || color === 'lightGray';

  if (isIOS) {
    return {
      background: backgroundColor ?? getIOSVariantColor(color, iosColors),
      content: color === 'lightGray' ? iosColors.label : iosColors.white,
    };
  }
  return {
    background: backgroundColor ?? getVariant({ variant: color, colors }),
    content: lightContent ? gray[800] : gray[50],
  };
};

export const getSurfaceStyles = ({
  isIOS,
  disabled,
  extended,
  metrics,
  background,
}: {
  isIOS: boolean;
  disabled: boolean;
  extended: boolean;
  metrics: Metrics;
  background: ColorValue;
}): ViewStyle => {
  const shape: ViewStyle = extended
    ? { height: metrics.extendedHeight, minWidth: metrics.extendedHeight, borderRadius: metrics.extendedRadius }
    : { width: metrics.size, height: metrics.size, borderRadius: metrics.radius };

  const shadow: ViewStyle = isIOS
    ? getIOSShadow(disabled ? 'none' : 'lg')
    : disabled
    ? { elevation: 0 }
    : {
        elevation: 6,
        shadowColor: '#000000',
        shadowOpacity: 0.25,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
      };

  return { ...shape, ...shadow, backgroundColor: background, ...(disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 }) };
};

export const getLabelStyles = ({ isIOS, metrics, color }: { isIOS: boolean; metrics: Metrics; color: string }): TextStyle =>
  isIOS
    ? { color, fontSize: metrics.font, fontWeight: '600', fontFamily: iosFontFamily }
    : { color, fontSize: metrics.font, fontWeight: '500' };
