import React, { useEffect, useRef } from 'react';
import { Animated, I18nManager, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { CHEVRON_DURATION, styles } from './TreeView.styles';

type TreeViewChevronProps = { expanded: boolean; color: string; testID: string };

export const TreeViewChevron = ({ expanded, color, testID }: TreeViewChevronProps) => {
  const progress = useRef(new Animated.Value(expanded ? 1 : 0)).current;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    Animated.timing(progress, {
      toValue: expanded ? 1 : 0,
      duration: reduceMotion ? 0 : CHEVRON_DURATION,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  // The chevron points down when expanded and to the end of the row when collapsed.
  const rotate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [I18nManager.isRTL ? '90deg' : '-90deg', '0deg'],
  });

  return (
    <Animated.View testID={testID} style={{ transform: [{ rotate }] }}>
      <View style={[styles.chevron, { borderColor: color }]} />
    </Animated.View>
  );
};
