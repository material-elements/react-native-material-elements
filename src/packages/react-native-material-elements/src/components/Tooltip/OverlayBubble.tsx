import React from 'react';
import { LayoutChangeEvent, StyleProp, TextStyle, View, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { getArrowStyle, styles } from './Tooltip.styles';
import { ResolvedPlacement, Size } from './utils';

export const SCREEN_PADDING = 8;
const TOOLTIP_MAX_WIDTH = 280;

type OverlayTextProps = { node: React.ReactNode; textStyle: StyleProp<TextStyle>; extra?: object };

const OverlayText = ({ node, textStyle, extra }: OverlayTextProps) =>
  typeof node === 'string' || typeof node === 'number' ? <Text style={[textStyle, extra]}>{node}</Text> : <>{node}</>;

const getPositionStyle = (position: ResolvedPlacement | null, size: Size | null, isRTL: boolean): StyleProp<ViewStyle> => {
  if (!position) {
    return styles.hiddenBubble;
  }
  return {
    // Window coordinates are physical, `left` is flipped in RTL while `end` is measured from the physical left edge
    [isRTL ? 'end' : 'left']: position.left,
    top: position.top,
    width: size?.width,
  };
};

const getMaxWidthStyle = (windowWidth: number, isTooltip: boolean): ViewStyle => {
  const available = windowWidth - SCREEN_PADDING * 2;
  return { maxWidth: isTooltip ? Math.min(TOOLTIP_MAX_WIDTH, available) : available };
};

const getBubbleAccessibility = (isTooltip: boolean, onDismiss: () => void) => ({
  pointerEvents: isTooltip ? ('none' as const) : ('auto' as const),
  accessibilityRole: isTooltip ? ('tooltip' as 'text') : undefined,
  accessibilityLiveRegion: isTooltip ? ('polite' as const) : undefined,
  onAccessibilityEscape: isTooltip ? undefined : onDismiss,
});

type BubbleContentProps = Pick<OverlayBubbleProps, 'isTooltip' | 'title' | 'content' | 'textStyle'>;

const BubbleContent = ({ isTooltip, title, content, textStyle }: BubbleContentProps) => {
  if (isTooltip) {
    return <OverlayText node={title ?? content} textStyle={textStyle} />;
  }
  return (
    <>
      {title ? <OverlayText node={title} textStyle={textStyle} extra={styles.title} /> : null}
      <OverlayText node={content} textStyle={textStyle} />
    </>
  );
};

export interface OverlayBubbleProps {
  isTooltip: boolean;
  testID: string;
  windowWidth: number;
  isRTL: boolean;
  position: ResolvedPlacement | null;
  size: Size | null;
  hasArrow: boolean;
  arrowColor: string;
  bubbleStyle: StyleProp<ViewStyle>;
  textStyle: StyleProp<TextStyle>;
  title?: React.ReactNode;
  content?: React.ReactNode;
  sx?: BaseStyles;
  style?: StyleProp<ViewStyle>;
  onLayout: (event: LayoutChangeEvent) => void;
  onDismiss: () => void;
}

export const OverlayBubble = ({
  isTooltip,
  testID,
  windowWidth,
  isRTL,
  position,
  size,
  hasArrow,
  arrowColor,
  bubbleStyle,
  textStyle,
  title,
  content,
  sx,
  style,
  onLayout,
  onDismiss,
}: OverlayBubbleProps) => (
  <View
    testID={testID}
    onLayout={onLayout}
    {...getBubbleAccessibility(isTooltip, onDismiss)}
    style={[
      styles.bubble,
      bubbleStyle,
      getMaxWidthStyle(windowWidth, isTooltip),
      sx && generateElementStyles(sx),
      style,
      getPositionStyle(position, size, isRTL),
    ]}>
    <BubbleContent isTooltip={isTooltip} title={title} content={content} textStyle={textStyle} />
    {hasArrow && position ? (
      <View
        testID={`${testID}-arrow`}
        style={[styles.arrow, getArrowStyle(position.placement, position.arrowOffset, arrowColor, isRTL)]}
      />
    ) : null}
  </View>
);
