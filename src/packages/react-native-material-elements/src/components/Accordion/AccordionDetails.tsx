import React, { useMemo } from 'react';
import { View, ViewStyle } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign } from '../../libraries';
import { StyledProps } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { accordionIOSDetailsStyles } from './Accordion.style';

export interface AccordionDetailsProps extends React.ComponentPropsWithRef<typeof View>, StyledProps {
  disable?: boolean;
  /**
   * Visual language of the component. Falls back to the ThemeProvider `design`, then `material`.
   */
  design?: Design;
}

export const AccordionDetails = React.forwardRef<View, AccordionDetailsProps>(
  ({ style, disable, children, design, ...props }, ref) => {
    const { getStyleFromProps } = useRestyle(props);
    const isIOS = useDesign(design) === 'ios';

    const accordionStyle: ViewStyle = useMemo(
      () =>
        isIOS
          ? accordionIOSDetailsStyles({ disable })
          : {
              width: '100%',
              opacity: disable ? 0.5 : 1,
              paddingTop: 8,
              paddingHorizontal: 12,
              paddingBottom: 15,
            },
      [isIOS, disable],
    );

    return (
      <View style={[accordionStyle, getStyleFromProps(), style]} {...props} ref={ref}>
        {React.Children.map(children, child =>
          React.isValidElement(child)
            ? React.cloneElement(child as React.ReactElement<Record<string, unknown>>, { disabled: disable })
            : child,
        )}
      </View>
    );
  },
);

AccordionDetails.displayName = 'AccordionDetails';
