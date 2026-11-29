import React, { createContext, useContext } from 'react';
import { View } from 'react-native';
import { Design, useDesign, useIOSColors } from '../../libraries';
import { Box } from '../Box';
import { BoxProps } from '../types';
import { Text } from '../Typography';
import { iosAppBarItemStyles, iosAppBarStyles, iosAppBarTitleStyles, styles } from './AppBar.styles';

export type AppBarProps = BoxProps & {
  /**
   * Title of the app bar. In the `ios` design it is centered in the bar like a UINavigationBar headline.
   */
  title?: React.ReactNode;
  /**
   * Visual design of the component. `ios` renders a translucent style navigation bar (centered headline title,
   * hairline bottom border, no elevation) on every platform. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
};

export type AppBarItemProps = BoxProps & {
  /** Visual design of the component, defaults to the design of the parent AppBar. */
  design?: Design;
};

const AppBarDesignContext = createContext<Design | undefined>(undefined);

export const AppBar = React.forwardRef<View, AppBarProps>(({ style, title, children, design: designProp, ...props }, ref) => {
  const design = useDesign(designProp);
  const iosColors = useIOSColors();

  if (design === 'ios') {
    return (
      <AppBarDesignContext.Provider value={design}>
        <Box style={[styles.appBarContainer, iosAppBarStyles(iosColors), style]} {...props} ref={ref}>
          {title ? (
            <View style={styles.iosTitleContainer} pointerEvents="none">
              {typeof title === 'string' ? (
                <Text accessibilityRole="header" numberOfLines={1} design={design} style={iosAppBarTitleStyles(iosColors)}>
                  {title}
                </Text>
              ) : (
                title
              )}
            </View>
          ) : null}
          {children}
        </Box>
      </AppBarDesignContext.Provider>
    );
  }

  return (
    <Box style={[styles.appBarContainer, style]} {...props} ref={ref}>
      {typeof title === 'string' ? (
        <Text accessibilityRole="header" style={styles.appBarTitle}>
          {title}
        </Text>
      ) : (
        title
      )}
      {children}
    </Box>
  );
});

export const AppBarItem = React.forwardRef<View, AppBarItemProps>(({ style, design: designProp, ...props }, ref) => {
  const appBarDesign = useContext(AppBarDesignContext);
  const design = useDesign(designProp ?? appBarDesign);

  return (
    <Box style={[styles.appBarItemContainer, ...(design === 'ios' ? [iosAppBarItemStyles] : []), style]} {...props} ref={ref} />
  );
});
