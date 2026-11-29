import React from 'react';
import { View } from 'react-native';
import { AnchoredOverlay } from './AnchoredOverlay';
import { TooltipProps } from './Tooltip.types';

/**
 * Wraps an element and shows a short text next to it on long press (or press, or controlled with `open`).
 */
export const Tooltip = React.forwardRef<View, TooltipProps>(({ placement = 'top', ...props }, ref) => (
  <AnchoredOverlay variant="tooltip" defaultTrigger="longPress" placement={placement} {...props} ref={ref} />
));

Tooltip.displayName = 'Tooltip';
