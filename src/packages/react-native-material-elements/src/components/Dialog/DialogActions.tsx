import React from 'react';
import { View } from 'react-native';
import { useIOSColors } from '../../libraries';
import { Box } from '../Box';
import { Button } from '../Button';
import {
  styles,
  dialogActionsContainerStyles as dialogActionCStyles,
  iosDialogActionsStyles,
  iosDialogActionStyles,
} from './Dialog.styles';
import { useDialogDesign } from './DialogContext';
import { DialogActionsProps } from './Dialog.types';

export const DialogActions = React.forwardRef<View, DialogActionsProps>(
  ({ style, children, dialogActionsContainerStyles, align = 'right', design: designProp, ...props }, ref) => {
    const design = useDialogDesign(designProp);
    const iosColors = useIOSColors();

    if (design === 'ios') {
      const actions = React.Children.toArray(children);
      const stacked = actions.length > 2;

      return (
        <Box ref={ref} style={[styles.dialogActions, iosDialogActionsStyles(iosColors), style]} {...props}>
          <View
            style={[
              styles.dialogActionsContainer,
              styles.iosDialogActionsContainer,
              stacked && styles.iosDialogActionsStacked,
              dialogActionsContainerStyles,
            ]}>
            {actions.map((action, index) => {
              const isPrimary = index === actions.length - 1;
              // Buttons become plain full-width text actions, the last one is the preferred (bold) action.
              const child =
                React.isValidElement<React.ComponentProps<typeof Button>>(action) && action.type === Button
                  ? React.cloneElement(action, {
                      design,
                      variation: action.props.variation ?? 'text',
                      labelStyles: { fontWeight: isPrimary ? '600' : '400', ...action.props.labelStyles },
                    })
                  : action;

              return (
                <View key={index} style={iosDialogActionStyles(iosColors, stacked, index)}>
                  {child}
                </View>
              );
            })}
          </View>
        </Box>
      );
    }

    return (
      <Box ref={ref} style={[styles.dialogActions, dialogActionCStyles({ align }), style]} {...props}>
        <View style={[styles.dialogActionsContainer, dialogActionsContainerStyles]}>{children}</View>
      </Box>
    );
  },
);
