import React, { useCallback, useMemo, useState } from 'react';
import {
  Animated,
  ColorValue,
  DimensionValue,
  I18nManager,
  LayoutChangeEvent,
  LayoutRectangle,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { useReducedMotion, useRestyle } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { StyledProps } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { IOSColors } from '../../libraries/themes/design';
import { Theme } from '../../libraries/types';
import { MeasureElementRect, PortalProps } from '../../types';
import { screenHeight, screenWidth } from '../../utils';
import { Portal } from '../Portal';
import { menuContainerStyle, styles } from './Menu.styles';

export type MenuProps = ViewProps & {
  /** Controls whether the menu is open or closed */
  open?: boolean;

  /** Callback function triggered when the menu is requested to close */
  onClose?: () => void;

  /** The reference element used to position the menu */
  anchorEl?: MeasureElementRect | null;

  /** Space between the menu and the anchor element */
  elemSpace?: number;

  /** The width of the menu, accepts values like 'auto', '100%', or specific dimensions */
  width?: DimensionValue;

  /** The height of the menu, accepts values like 'auto', '100%', or specific dimensions */
  height?: DimensionValue;

  /** The border color of the menu */
  borderColor?: ColorValue;

  /** The background color of the menu */
  backgroundColor?: ColorValue;

  /** If true, the menu takes up the full width of its container */
  fullWidth?: boolean;

  /** Extra spacing added to adjust the vertical position of the menu */
  menuYPosSpacer?: number;

  /** The spacing from the screen edges to prevent overflow */
  screenSideSpacer?: number;

  /** Test id for portal component */
  portalTestId?: string;

  portalProps?: PortalProps;

  /**
   * Visual design of the component. `ios` renders a rounded context menu with a soft iOS shadow on every platform.
   * Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;
} & StyledProps;

export type MenuContainerStyle = Pick<MenuProps, 'borderColor' | 'width' | 'height' | 'backgroundColor' | 'fullWidth'> & {
  theme: Theme;
  iosColors?: IOSColors;
};

const SCREEN_SIDE_SPACER = 30;
const SCREEN_BOTTOM_SPACER = 100;
const MENU_Y_POS_SPACER = 10;
// horizontal padding of the portal modal container on each side
const MODAL_SIDE_PADDING = 10;

export const Menu = React.forwardRef<View, MenuProps>(
  (
    {
      open,
      onClose,
      children,
      style,
      anchorEl,
      width,
      height,
      backgroundColor,
      portalProps,
      portalTestId = 'menu-portal-test-id',
      elemSpace = 3,
      fullWidth = false,
      menuYPosSpacer = MENU_Y_POS_SPACER,
      screenSideSpacer = SCREEN_SIDE_SPACER,
      design,
      ...props
    },
    ref,
  ) => {
    const [menuRect, setMenuRect] = useState<LayoutRectangle | null>(null);
    const themeColors = useThemeColorsSelector();
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const reducedMotion = useReducedMotion();
    const isRTL = I18nManager.isRTL;
    const { getStyleFromProps } = useRestyle(props);

    const { modalContainerProps, ...rest } = portalProps || {};

    const calculateXPosition = useMemo(() => {
      if (menuRect && anchorEl) {
        const menuRightEdge = anchorEl.pageX + menuRect.width;

        if (menuRightEdge + screenSideSpacer > screenWidth) {
          return Math.abs(menuRect.width - anchorEl.pageX) + anchorEl.width - 10;
        } else {
          return anchorEl.x;
        }
      }
      return 0;
    }, [menuRect, anchorEl, screenSideSpacer]);

    const calculateYPosition = useMemo(() => {
      if (anchorEl && menuRect) {
        if (menuRect.height + anchorEl.pageY + SCREEN_BOTTOM_SPACER > screenHeight) {
          return Math.abs(anchorEl.pageY - menuRect.height - menuYPosSpacer);
        }
        return anchorEl.height + anchorEl.pageY;
      }
      return 0;
    }, [anchorEl, menuRect, menuYPosSpacer]);

    // In RTL the menu is laid out from the right edge, so the physical x position is made relative to that edge
    const rtlOffset = isRTL && menuRect ? screenWidth - menuRect.width - MODAL_SIDE_PADDING * 2 : 0;

    const animatedStyles: ViewStyle = useMemo(
      () => ({
        transform: [
          { translateX: fullWidth ? 0 : calculateXPosition - rtlOffset },
          { translateY: calculateYPosition + elemSpace },
        ],
      }),
      [fullWidth, calculateXPosition, rtlOffset, calculateYPosition, elemSpace],
    );

    const menuViewOnLayout = useCallback((event: LayoutChangeEvent) => {
      const { layout } = event.nativeEvent;
      setMenuRect(layout);
    }, []);

    return (
      <Portal
        animationType={reducedMotion ? 'none' : 'fade'}
        visible={open}
        onClose={onClose}
        modalContainerProps={{ ...modalContainerProps, style: [styles.dropDownModal, modalContainerProps?.style] }}
        testID={portalTestId}
        {...rest}>
        <Animated.View
          style={[
            styles.menuContainer,
            isIOS && styles.iosMenuContainer,
            animatedStyles,
            menuContainerStyle({
              theme: themeColors,
              width,
              height,
              backgroundColor,
              fullWidth,
              iosColors: isIOS ? iosColors : undefined,
            }),
            getStyleFromProps(),
            style,
          ]}
          ref={ref}
          onLayout={menuViewOnLayout}
          accessibilityRole="menu"
          accessibilityViewIsModal
          importantForAccessibility="yes"
          {...props}>
          {children}
        </Animated.View>
      </Portal>
    );
  },
);
