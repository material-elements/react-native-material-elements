import { Platform, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { getIOSShadow, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';
import { ARROW_SIZE } from './utils';
import { TooltipPlacement } from './Tooltip.types';

export type OverlayVariant = 'tooltip' | 'popover';

export const styles = StyleSheet.create({
  hiddenBubble: {
    left: 0,
    top: 0,
    opacity: 0,
  },
  bubble: {
    position: 'absolute',
  },
  arrow: {
    position: 'absolute',
    width: ARROW_SIZE,
    height: ARROW_SIZE,
    transform: [{ rotate: '45deg' }],
  },
  trigger: {
    alignSelf: 'flex-start',
  },
  title: {
    fontWeight: '600',
    marginBottom: 4,
  },
});

interface BubbleStylesArgs {
  variant: OverlayVariant;
  isIOS: boolean;
  isDark: boolean;
  colors: Theme;
  iosColors: IOSColors;
}

export const getBubbleStyles = ({ variant, isIOS, isDark, colors, iosColors }: BubbleStylesArgs) => {
  if (isIOS && variant === 'tooltip') {
    const backgroundColor = isDark ? iosColors.gray4 : 'rgba(28,28,30,0.94)';
    return {
      backgroundColor,
      bubble: {
        backgroundColor,
        borderRadius: iosRadius.sm,
        paddingHorizontal: 12,
        paddingVertical: 7,
        ...getIOSShadow('md'),
      } as ViewStyle,
      text: { color: iosColors.white, fontSize: iosFont.footnote, fontFamily: iosFontFamily } as TextStyle,
    };
  }

  if (isIOS) {
    return {
      backgroundColor: iosColors.elevatedBackground,
      bubble: {
        backgroundColor: iosColors.elevatedBackground,
        borderRadius: iosRadius.lg,
        padding: 14,
        ...getIOSShadow('lg'),
      } as ViewStyle,
      text: { color: iosColors.label, fontSize: iosFont.subhead, fontFamily: iosFontFamily } as TextStyle,
    };
  }

  if (variant === 'tooltip') {
    return {
      backgroundColor: colors.gray[800],
      bubble: { backgroundColor: colors.gray[800], borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4 } as ViewStyle,
      text: { color: colors.gray[50], fontSize: 12, fontWeight: '500' } as TextStyle,
    };
  }

  return {
    backgroundColor: colors.gray[100],
    bubble: {
      backgroundColor: colors.gray[100],
      borderRadius: 12,
      padding: 16,
      borderWidth: Platform.OS === 'android' ? 0 : StyleSheet.hairlineWidth,
      borderColor: colors.gray[300],
      elevation: 4,
      shadowColor: '#000000',
      shadowOpacity: 0.2,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 3 },
    } as ViewStyle,
    text: { color: colors.gray[900], fontSize: 14 } as TextStyle,
  };
};

export const getArrowStyle = (placement: TooltipPlacement, offset: number, backgroundColor: string, isRTL = false): ViewStyle => {
  const half = ARROW_SIZE / 2;
  // Offsets are physical, `left`/`right` are flipped in RTL so the logical edges are used there
  const leftEdge = isRTL ? 'end' : 'left';
  const rightEdge = isRTL ? 'start' : 'right';

  switch (placement) {
    case 'top':
      return { backgroundColor, bottom: -half, [leftEdge]: offset - half };
    case 'bottom':
      return { backgroundColor, top: -half, [leftEdge]: offset - half };
    case 'left':
      return { backgroundColor, [rightEdge]: -half, top: offset - half };
    default:
      return { backgroundColor, [leftEdge]: -half, top: offset - half };
  }
};
