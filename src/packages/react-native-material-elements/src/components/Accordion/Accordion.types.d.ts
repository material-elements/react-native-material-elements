import React from 'react';
import { StyleProp, TouchableWithoutFeedback, ViewStyle } from 'react-native';
import { ThemedIconProp } from '../../hooks';
import { StyledProps } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

/**
 * Props for the AccordionSummary component.
 */
export interface AccordionSummaryProps extends React.ComponentPropsWithRef<typeof TouchableWithoutFeedback>, StyledProps {
  /**
   * Icon displayed to indicate expansion state.
   */
  expandIcon?: ThemedIconProp;

  /**
   * Styles for the wrapper around summary child elements.
   */
  summaryChildWrapperStyles?: StyleProp<ViewStyle>;

  /**
   * Styles for the wrapper around the expand icon.
   */
  expandIconWrapperStyles?: StyleProp<ViewStyle>;

  /**
   * Duration of the rotation animation for the expand icon.
   */
  rotateAnimationDuration?: number;

  /**
   * Duration of the height value animation.
   */
  heightValueAnimationDuration?: number;

  /**
   * Duration of the accordion summary animated view
   */
  accordionDetailsOpacityDuration?: number;

  /**
   * Range of rotation animation values.
   */
  rotateAnimationRange?: [string, string];

  /**
   * Content to display in the expanded accordion details.
   */
  accordionDetails?: React.ReactNode;

  /**
   * Styles for the wrapper around the entire accordion component.
   */
  accordionWrapperStyles?: StyleProp<ViewStyle>;

  /**
   * Determines if the accordion is expanded or collapsed.
   */
  defaultExpanded?: boolean;

  /**
   * Show the accordion top border
   */
  topBorder?: boolean;

  /**
   * Show the accordion bottom border
   */
  bottomBorder?: boolean;

  /**
   * When the accordion is collapsed or expend the function is called
   */
  onExpand?: () => void;

  /**
   * A React node to be displayed at the start of the accordion.
   */
  startAdornment?: ThemedIconProp;

  /**
   * Style for the start adornment container.
   */
  startAdornmentContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Styles for the child node wrapper
   */
  childrenWrapperStyles?: StyleProp<ViewStyle>;

  headerTestId?: string;
  /**
   * Visual language of the summary row. `ios` renders a grouped row with a press highlight and a chevron that rotates
   * on expand (used as the default `expandIcon`). Falls back to the ThemeProvider `design`, then `material`.
   */
  design?: Design;
}
