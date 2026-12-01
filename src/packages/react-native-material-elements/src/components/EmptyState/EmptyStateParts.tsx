import React from 'react';
import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { styles } from './EmptyState.styles';

const isTextNode = (node: React.ReactNode) => typeof node === 'string' || typeof node === 'number';

interface PartProps {
  testID: string;
  children?: React.ReactNode;
}

export const EmptyStateIcon = ({ testID, children }: PartProps) => {
  if (!children) {
    return null;
  }
  return (
    <View testID={`${testID}-icon`} style={styles.icon}>
      {children}
    </View>
  );
};

export const EmptyStateTitle = ({
  testID,
  title,
  textStyle,
}: {
  testID: string;
  title?: React.ReactNode;
  textStyle: StyleProp<TextStyle>;
}) => {
  if (!title) {
    return null;
  }
  const isText = isTextNode(title);
  return (
    <View testID={`${testID}-title`} accessibilityRole="header" accessible={isText}>
      {isText ? <Text style={[styles.title, textStyle]}>{title}</Text> : title}
    </View>
  );
};

export const EmptyStateDescription = ({
  testID,
  description,
  textStyle,
}: {
  testID: string;
  description?: React.ReactNode;
  textStyle: StyleProp<TextStyle>;
}) => {
  if (!description) {
    return null;
  }
  if (!isTextNode(description)) {
    return <View testID={`${testID}-description`}>{description}</View>;
  }
  return (
    <Text testID={`${testID}-description`} style={[styles.description, textStyle]}>
      {description}
    </Text>
  );
};

export const EmptyStateContent = ({ testID, children }: PartProps) => {
  if (!children) {
    return null;
  }
  return (
    <View testID={`${testID}-content`} style={styles.content}>
      {children}
    </View>
  );
};

export const EmptyStateActions = ({
  testID,
  style,
  action,
  secondaryAction,
}: {
  testID: string;
  style: StyleProp<ViewStyle>;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}) => {
  if (!action && !secondaryAction) {
    return null;
  }
  return (
    <View testID={`${testID}-actions`} style={[styles.actions, style]}>
      {secondaryAction}
      {action}
    </View>
  );
};
