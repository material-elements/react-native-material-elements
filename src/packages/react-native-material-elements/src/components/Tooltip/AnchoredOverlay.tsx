import React, { useMemo } from 'react';
import { I18nManager, Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useContextSelector } from 'use-context-selector';
import { useReducedMotion } from '../../hooks';
import { ThemeContext, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { applyDefaults } from '../../utils/applyDefaults';
import { OverlayBubble, SCREEN_PADDING } from './OverlayBubble';
import { getBubbleStyles, OverlayVariant, styles } from './Tooltip.styles';
import { PopoverProps, TooltipTrigger } from './Tooltip.types';
import { useAnchorMeasure } from './useAnchorMeasure';
import { useOverlayOpen } from './useOverlayOpen';
import { ARROW_PROTRUSION, Rect, resolvePlacement, Size } from './utils';

interface AnchoredOverlayProps extends PopoverProps {
  variant: OverlayVariant;
  defaultTrigger: TooltipTrigger;
}

const getOverlayDefaults = ({ variant, defaultTrigger }: AnchoredOverlayProps) =>
  ({
    defaultOpen: false,
    trigger: defaultTrigger,
    placement: 'bottom',
    offset: 6,
    flip: true,
    enterDelay: 0,
    leaveDelay: 0,
    disabled: false,
    testID: `${variant}-trigger-test-id`,
    contentTestID: `${variant}-content-test-id`,
    backdropTestID: `${variant}-backdrop-test-id`,
  } as const);

const getTriggerHandlers = (trigger: TooltipTrigger, open: () => void) => ({
  onPress: trigger === 'press' ? open : undefined,
  onLongPress: trigger === 'longPress' ? open : undefined,
});

type PositionArgs = {
  anchor: Rect | null;
  size: Size | null;
  placement: NonNullable<PopoverProps['placement']>;
  window: Size;
  gap: number;
  flip: boolean;
};

type TriggerA11yArgs = { isTooltip: boolean; tooltipText: React.ReactNode; isOpen: boolean; disabled: boolean };

const getTriggerAccessibility = ({ isTooltip, tooltipText, isOpen, disabled }: TriggerA11yArgs) => ({
  accessibilityHint: isTooltip && typeof tooltipText === 'string' ? tooltipText : undefined,
  accessibilityState: isTooltip ? undefined : { expanded: isOpen, disabled },
});

const useBubbleTheme = (variant: OverlayVariant, design: PopoverProps['design']) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isDark = !!useContextSelector(ThemeContext, values => values?.isDark);
  const isIOS = useDesign(design) === 'ios';
  const bubbleStyles = useMemo(
    () => getBubbleStyles({ variant, isIOS, isDark, colors: themeColors, iosColors }),
    [variant, isIOS, isDark, themeColors, iosColors],
  );

  return { isIOS, ...bubbleStyles };
};

const useOverlayPosition = ({ anchor, size, placement, window, gap, flip }: PositionArgs) =>
  useMemo(
    () => (anchor && size ? resolvePlacement({ placement, anchor, size, window, gap, padding: SCREEN_PADDING, flip }) : null),
    [anchor, size, placement, window, gap, flip],
  );

export const AnchoredOverlay = React.forwardRef<View, AnchoredOverlayProps>((allProps, ref) => {
  const {
    variant,
    children,
    content,
    title,
    open,
    defaultOpen,
    onOpenChange,
    trigger,
    placement,
    arrow: arrowProp,
    offset,
    flip,
    enterDelay,
    leaveDelay,
    disabled,
    design,
    style,
    sx,
    textStyle,
    wrapperStyle,
    testID,
    contentTestID,
    backdropTestID,
  } = applyDefaults(allProps, getOverlayDefaults(allProps));

  const window = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  const isRTL = I18nManager.isRTL;

  const { isOpen, requestOpen } = useOverlayOpen({ open, defaultOpen, onOpenChange, enterDelay, leaveDelay, disabled });
  const { setRefs, anchor, size, onLayout } = useAnchorMeasure(ref, isOpen);

  const { isIOS, bubble, text, backgroundColor } = useBubbleTheme(variant, design);
  const hasArrow = arrowProp ?? (variant === 'popover' && isIOS);
  const position = useOverlayPosition({
    anchor,
    size,
    placement,
    window,
    gap: offset + (hasArrow ? ARROW_PROTRUSION : 0),
    flip,
  });

  const isTooltip = variant === 'tooltip';
  const tooltipText = title ?? content;
  const triggerHandlers = getTriggerHandlers(trigger, () => requestOpen(true));
  const close = () => requestOpen(false);

  return (
    <>
      <Pressable
        ref={setRefs}
        collapsable={false}
        testID={testID}
        disabled={disabled}
        style={[styles.trigger, wrapperStyle]}
        {...triggerHandlers}
        {...getTriggerAccessibility({ isTooltip, tooltipText, isOpen, disabled })}>
        {children}
      </Pressable>
      <Modal
        transparent
        statusBarTranslucent
        animationType={reduceMotion ? 'none' : 'fade'}
        visible={isOpen && !!anchor}
        onRequestClose={close}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          testID={backdropTestID}
          accessibilityLabel="Close"
          accessibilityRole="button"
        />
        <OverlayBubble
          isTooltip={isTooltip}
          testID={contentTestID}
          windowWidth={window.width}
          isRTL={isRTL}
          position={position}
          size={size}
          hasArrow={hasArrow}
          arrowColor={backgroundColor}
          bubbleStyle={bubble}
          textStyle={[text, textStyle]}
          title={title}
          content={content}
          sx={sx}
          style={style}
          onLayout={onLayout}
          onDismiss={close}
        />
      </Modal>
    </>
  );
});

AnchoredOverlay.displayName = 'AnchoredOverlay';
