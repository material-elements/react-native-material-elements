import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Design } from '../../libraries/themes/design';
import { Box } from '../Box';
import { BoxProps } from '../Box/Box.types';
import { accordionIOSWrapperStyles, accordionWrapperStyles } from './Accordion.style';

export interface AccordionProps extends BoxProps {
  square?: boolean;
  disable?: boolean;
  /**
   * Visual language of the accordion. `ios` renders a rounded grouped surface, it is also applied to the summary and details.
   * Falls back to the ThemeProvider `design`, then `material`.
   */
  design?: Design;
}

export const Accordion = React.forwardRef<View, AccordionProps>(
  ({ style, children, square = false, disable = false, design, ...props }, ref) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const { getStyleFromProps } = useRestyle(props);

    const accordionContainerStyles = useMemo(
      () =>
        isIOS
          ? accordionIOSWrapperStyles({ colors: iosColors, disable, square })
          : accordionWrapperStyles({ colors: themeColors, disable, square }),
      [isIOS, iosColors, themeColors, disable, square],
    );

    return (
      <Box style={[accordionContainerStyles, getStyleFromProps(), style]} {...props} ref={ref}>
        {React.Children.map(children, child =>
          React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
                disabled: disable,
                ...(design && { design }),
              })
            : child,
        )}
      </Box>
    );
  },
);
Accordion.displayName = 'Accordion';
