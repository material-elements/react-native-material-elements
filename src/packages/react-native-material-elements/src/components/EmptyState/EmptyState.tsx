import React from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getActionsStyles, getContainerStyles, getDescriptionStyles, getTitleStyles, styles } from './EmptyState.styles';
import { EmptyStateActions, EmptyStateContent, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from './EmptyStateParts';
import { EmptyStateProps } from './EmptyState.types';

export const EmptyState = React.forwardRef<View, EmptyStateProps>(
  (
    {
      icon,
      title,
      description,
      action,
      secondaryAction,
      size = 'medium',
      children,
      style,
      sx,
      titleStyle,
      descriptionStyle,
      actionsStyle,
      design,
      testID = 'empty-state',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const styleArgs = { colors, iosColors, isIOS, size };

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        style={[styles.container, getContainerStyles({ size }), style, sx && generateElementStyles(sx)]}>
        <EmptyStateIcon testID={testID}>{icon}</EmptyStateIcon>
        <EmptyStateTitle testID={testID} title={title} textStyle={[getTitleStyles(styleArgs), titleStyle]} />
        <EmptyStateDescription
          testID={testID}
          description={description}
          textStyle={[getDescriptionStyles(styleArgs), descriptionStyle]}
        />
        <EmptyStateContent testID={testID}>{children}</EmptyStateContent>
        <EmptyStateActions
          testID={testID}
          style={[getActionsStyles({ size }), actionsStyle]}
          action={action}
          secondaryAction={secondaryAction}
        />
      </View>
    );
  },
);

EmptyState.displayName = 'EmptyState';
