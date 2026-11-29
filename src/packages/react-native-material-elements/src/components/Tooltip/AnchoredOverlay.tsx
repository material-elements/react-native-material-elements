import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { I18nManager, LayoutChangeEvent, Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useContextSelector } from 'use-context-selector';
import { useReducedMotion } from '../../hooks';
import { ThemeContext, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { getArrowStyle, getBubbleStyles, OverlayVariant, styles } from './Tooltip.styles';
import { PopoverProps, TooltipTrigger } from './Tooltip.types';
import { ARROW_PROTRUSION, Rect, resolvePlacement, Size } from './utils';

const SCREEN_PADDING = 8;

interface AnchoredOverlayProps extends PopoverProps {
  variant: OverlayVariant;
  defaultTrigger: TooltipTrigger;
}

const isSameSize = (a: Size | null, b: Size) => !!a && a.width === b.width && a.height === b.height;

export const AnchoredOverlay = React.forwardRef<View, AnchoredOverlayProps>(
  (
    {
      variant,
      defaultTrigger,
      children,
      content,
      title,
      open: openProp,
      defaultOpen = false,
      onOpenChange,
      trigger = defaultTrigger,
      placement = 'bottom',
      arrow: arrowProp,
      offset = 6,
      flip = true,
      enterDelay = 0,
      leaveDelay = 0,
      disabled = false,
      design,
      style,
      sx,
      textStyle,
      wrapperStyle,
      testID = `${variant}-trigger-test-id`,
      contentTestID = `${variant}-content-test-id`,
      backdropTestID = `${variant}-backdrop-test-id`,
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isDark = !!useContextSelector(ThemeContext, values => values?.isDark);
    const isIOS = useDesign(design) === 'ios';
    const window = useWindowDimensions();
    const reduceMotion = useReducedMotion();
    const isRTL = I18nManager.isRTL;

    const triggerRef = useRef<View>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout>>();
    const [innerOpen, setInnerOpen] = useState(defaultOpen);
    const [anchor, setAnchor] = useState<Rect | null>(null);
    const [size, setSize] = useState<Size | null>(null);

    const isControlled = openProp !== undefined;
    const isOpen = (isControlled ? openProp : innerOpen) && !disabled;
    const hasArrow = arrowProp ?? (variant === 'popover' && isIOS);

    const setRefs = useCallback(
      (node: View | null) => {
        (triggerRef as React.MutableRefObject<View | null>).current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    useEffect(
      () => () => {
        if (timerRef.current !== undefined) {
          clearTimeout(timerRef.current);
        }
      },
      [],
    );

    useEffect(() => {
      if (!isOpen) {
        setAnchor(null);
        setSize(null);
        return;
      }

      triggerRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
    }, [isOpen]);

    const requestOpen = useCallback(
      (next: boolean) => {
        if (timerRef.current !== undefined) {
          clearTimeout(timerRef.current);
        }
        const apply = () => {
          if (!isControlled) {
            setInnerOpen(next);
          }
          onOpenChange?.(next);
        };
        const delay = next ? enterDelay : leaveDelay;

        if (delay > 0) {
          timerRef.current = setTimeout(apply, delay);
        } else {
          apply();
        }
      },
      [isControlled, onOpenChange, enterDelay, leaveDelay],
    );

    const onLayout = useCallback((event: LayoutChangeEvent) => {
      const { width, height } = event.nativeEvent.layout;
      setSize(prev => (isSameSize(prev, { width, height }) ? prev : { width, height }));
    }, []);

    const { bubble, text, backgroundColor } = useMemo(
      () => getBubbleStyles({ variant, isIOS, isDark, colors: themeColors, iosColors }),
      [variant, isIOS, isDark, themeColors, iosColors],
    );

    const position = useMemo(
      () =>
        anchor && size
          ? resolvePlacement({
              placement,
              anchor,
              size,
              window,
              gap: offset + (hasArrow ? ARROW_PROTRUSION : 0),
              padding: SCREEN_PADDING,
              flip,
            })
          : null,
      [anchor, size, placement, window, offset, hasArrow, flip],
    );

    const renderText = (node: React.ReactNode, extra?: object) =>
      typeof node === 'string' || typeof node === 'number' ? <Text style={[text, textStyle, extra]}>{node}</Text> : node;

    const isTooltip = variant === 'tooltip';
    const tooltipText = title ?? content;

    return (
      <>
        <Pressable
          ref={setRefs}
          collapsable={false}
          testID={testID}
          disabled={disabled}
          style={[styles.trigger, wrapperStyle]}
          onPress={trigger === 'press' ? () => requestOpen(true) : undefined}
          onLongPress={trigger === 'longPress' ? () => requestOpen(true) : undefined}
          accessibilityHint={isTooltip && typeof tooltipText === 'string' ? tooltipText : undefined}
          accessibilityState={isTooltip ? undefined : { expanded: !!isOpen, disabled }}>
          {children}
        </Pressable>
        <Modal
          transparent
          statusBarTranslucent
          animationType={reduceMotion ? 'none' : 'fade'}
          visible={!!isOpen && !!anchor}
          onRequestClose={() => requestOpen(false)}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => requestOpen(false)}
            testID={backdropTestID}
            accessibilityLabel="Close"
            accessibilityRole="button"
          />
          <View
            testID={contentTestID}
            onLayout={onLayout}
            pointerEvents={isTooltip ? 'none' : 'auto'}
            accessibilityRole={isTooltip ? ('tooltip' as 'text') : undefined}
            accessibilityLiveRegion={isTooltip ? 'polite' : undefined}
            onAccessibilityEscape={isTooltip ? undefined : () => requestOpen(false)}
            style={[
              styles.bubble,
              bubble,
              { maxWidth: window.width - SCREEN_PADDING * 2 },
              isTooltip && { maxWidth: Math.min(280, window.width - SCREEN_PADDING * 2) },
              sx && generateElementStyles(sx),
              style,
              position
                ? {
                    // Window coordinates are physical, `left` is flipped in RTL while `end` is measured from the physical left edge
                    [isRTL ? 'end' : 'left']: position.left,
                    top: position.top,
                    width: size?.width,
                  }
                : styles.hiddenBubble,
            ]}>
            {isTooltip ? (
              renderText(tooltipText)
            ) : (
              <>
                {title ? renderText(title, styles.title) : null}
                {renderText(content)}
              </>
            )}
            {hasArrow && position ? (
              <View
                testID={`${contentTestID}-arrow`}
                style={[styles.arrow, getArrowStyle(position.placement, position.arrowOffset, backgroundColor, isRTL)]}
              />
            ) : null}
          </View>
        </Modal>
      </>
    );
  },
);

AnchoredOverlay.displayName = 'AnchoredOverlay';
