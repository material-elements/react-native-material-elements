import React from 'react';
import { Text, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getActionsStyles, getContainerStyles, getDescriptionStyles, getTitleStyles, styles } from './EmptyState.styles';
import { EmptyStateProps } from './EmptyState.types';

const isTextNode = (node: React.ReactNode) => typeof node === 'string' || typeof node === 'number';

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
    const hasActions = !!action || !!secondaryAction;

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        style={[styles.container, getContainerStyles({ size }), style, sx && generateElementStyles(sx)]}>
        {!!icon && (
          <View testID={`${testID}-icon`} style={styles.icon}>
            {icon}
          </View>
        )}
        {!!title && (
          <View testID={`${testID}-title`} accessibilityRole="header" accessible={isTextNode(title)}>
            {isTextNode(title) ? <Text style={[styles.title, getTitleStyles(styleArgs), titleStyle]}>{title}</Text> : title}
          </View>
        )}
        {!!description &&
          (isTextNode(description) ? (
            <Text
              testID={`${testID}-description`}
              style={[styles.description, getDescriptionStyles(styleArgs), descriptionStyle]}>
              {description}
            </Text>
          ) : (
            <View testID={`${testID}-description`}>{description}</View>
          ))}
        {!!children && (
          <View testID={`${testID}-content`} style={styles.content}>
            {children}
          </View>
        )}
        {hasActions && (
          <View testID={`${testID}-actions`} style={[styles.actions, getActionsStyles({ size }), actionsStyle]}>
            {secondaryAction}
            {action}
          </View>
        )}
      </View>
    );
  },
);

EmptyState.displayName = 'EmptyState';
