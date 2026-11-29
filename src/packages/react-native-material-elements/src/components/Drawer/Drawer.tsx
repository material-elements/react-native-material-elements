import React, { forwardRef, useMemo } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { DRAWER_SCRIM, iosPanelStyle, materialPanelStyle } from './Drawer.styles';
import { DrawerProps } from './Drawer.types';
import { PersistentDrawer } from './PersistentDrawer';
import { TemporaryDrawer } from './TemporaryDrawer';
import { resolveDrawerWidth } from './utils';

export const Drawer = forwardRef<View, DrawerProps>(
  (
    {
      open,
      onClose,
      anchor = 'left',
      width,
      variant = 'temporary',
      dismissOnBackdropPress = true,
      swipeToClose = true,
      children,
      style,
      sx,
      testID = 'drawer',
      design: designProp,
      ...props
    },
    ref,
  ) => {
    const design = useDesign(designProp);
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const { width: windowWidth } = useWindowDimensions();
    const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

    const isIOS = design === 'ios';
    const isTemporary = variant === 'temporary';
    const panelStyle = [
      isIOS ? iosPanelStyle(iosColors, anchor) : materialPanelStyle(colors, anchor, isTemporary),
      style,
      sxStyle,
    ];

    const bodyProps = {
      open,
      onClose,
      anchor,
      panelWidth: resolveDrawerWidth(width, windowWidth),
      panelStyle,
      panelRef: ref,
      testID,
      viewProps: props,
      children,
    };

    if (!isTemporary) {
      return <PersistentDrawer {...bodyProps} />;
    }

    return (
      <TemporaryDrawer
        {...bodyProps}
        scrimColor={isIOS ? iosColors.overlay : DRAWER_SCRIM}
        dismissOnBackdropPress={dismissOnBackdropPress}
        swipeToClose={swipeToClose}
      />
    );
  },
);

Drawer.displayName = 'Drawer';
