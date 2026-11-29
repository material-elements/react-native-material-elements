import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';
import { ToggleButtonGroupOrientation, ToggleButtonGroupSize } from './ToggleButtonGroup.types';

export const MATERIAL_DISABLED_OPACITY = 0.38;
export const ICON_GAP = 8;

export const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonFill: {
    flexGrow: 1,
    flexBasis: 0,
  },
  startIcon: {
    marginEnd: ICON_GAP,
  },
  endIcon: {
    marginStart: ICON_GAP,
  },
});

type SizeMetrics = { height: number; paddingHorizontal: number; fontSize: number; iosFontSize: number };

const sizes: Record<ToggleButtonGroupSize, SizeMetrics> = {
  small: { height: 32, paddingHorizontal: 12, fontSize: 13, iosFontSize: iosFont.footnote },
  medium: { height: 40, paddingHorizontal: 16, fontSize: 14, iosFontSize: iosFont.subhead },
  large: { height: 48, paddingHorizontal: 20, fontSize: 16, iosFontSize: iosFont.body },
};

const MIN_TOUCH_TARGET = 44;

export const getHitSlop = (size: ToggleButtonGroupSize) => {
  const extra = Math.max(0, (MIN_TOUCH_TARGET - sizes[size].height) / 2);
  return extra > 0 ? { top: extra, bottom: extra } : undefined;
};

type ColorArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean; color?: string };

export const getGroupColors = ({ colors, iosColors, isIOS, color }: ColorArgs) => {
  if (isIOS) {
    const tint = color ?? iosColors.blue;
    return {
      border: iosColors.separator,
      selectedBackground: tint,
      selectedContent: iosColors.white,
      background: iosColors.tertiaryFill,
      content: tint,
    };
  }

  return {
    border: colors.gray[300],
    selectedBackground: color ?? colors.primary[100],
    selectedContent: color ? '#FFFFFF' : colors.primary[800],
    background: 'transparent',
    content: colors.gray[800],
  };
};

export const getContainerStyles = ({
  isIOS,
  orientation,
  fullWidth,
  border,
}: {
  isIOS: boolean;
  orientation: ToggleButtonGroupOrientation;
  fullWidth: boolean;
  border: string;
}): ViewStyle => ({
  flexDirection: orientation === 'vertical' ? 'column' : 'row',
  alignSelf: fullWidth ? 'stretch' : 'flex-start',
  borderRadius: isIOS ? iosRadius.md : 8,
  ...(!isIOS && { borderWidth: 1, borderColor: border }),
});

export const getButtonStyles = ({
  size,
  isIOS,
  first,
  orientation,
  border,
  background,
  fullWidth,
}: {
  size: ToggleButtonGroupSize;
  isIOS: boolean;
  first: boolean;
  orientation: ToggleButtonGroupOrientation;
  border: string;
  background: string;
  fullWidth: boolean;
}): ViewStyle => {
  const { height, paddingHorizontal } = sizes[size];
  const separator: ViewStyle = first
    ? {}
    : orientation === 'vertical'
    ? { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: border }
    : { borderStartWidth: StyleSheet.hairlineWidth, borderStartColor: border };

  return {
    minHeight: height,
    paddingHorizontal,
    backgroundColor: background,
    ...(orientation === 'vertical' && fullWidth && { alignSelf: 'stretch' }),
    ...separator,
    ...(isIOS && { minWidth: height }),
  };
};

export const getLabelStyles = ({
  size,
  isIOS,
  color,
  selected,
}: {
  size: ToggleButtonGroupSize;
  isIOS: boolean;
  color: string;
  selected: boolean;
}): TextStyle =>
  isIOS
    ? { color, fontSize: sizes[size].iosFontSize, fontFamily: iosFontFamily, fontWeight: selected ? '600' : '400' }
    : { color, fontSize: sizes[size].fontSize, fontWeight: '500' };

export const getDisabledStyle = (isIOS: boolean): ViewStyle => ({
  opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY,
});
