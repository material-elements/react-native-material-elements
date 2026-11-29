import React from 'react';
import { View } from 'react-native';
import { AnchoredOverlay } from './AnchoredOverlay';
import { PopoverProps } from './Tooltip.types';

/**
 * Wraps an element and shows arbitrary content in an overlay anchored to it. Opens on press by default.
 */
export const Popover = React.forwardRef<View, PopoverProps>((props, ref) => (
  <AnchoredOverlay variant="popover" defaultTrigger="press" {...props} ref={ref} />
));

Popover.displayName = 'Popover';
