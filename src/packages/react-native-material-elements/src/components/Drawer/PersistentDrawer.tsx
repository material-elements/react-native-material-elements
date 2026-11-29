import React from 'react';
import { Animated, SafeAreaView, View } from 'react-native';
import { DrawerBodyProps } from './TemporaryDrawer';
import { styles } from './Drawer.styles';
import { useDrawerPresence } from './useDrawerPresence';

/** In-layout drawer, it animates its width so the sibling content reflows. */
export const PersistentDrawer: React.FC<DrawerBodyProps> = ({
  open,
  panelWidth,
  panelStyle,
  panelRef,
  testID,
  viewProps,
  children,
}) => {
  const { mounted, progress } = useDrawerPresence(open, false);

  if (!mounted) {
    return null;
  }

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: [0, panelWidth] });

  return (
    <Animated.View testID={`${testID}-wrapper`} style={[styles.persistentWrapper, { width }]}>
      <View ref={panelRef} testID={testID} style={[styles.persistentPanel, { width: panelWidth }, panelStyle]} {...viewProps}>
        <SafeAreaView style={styles.content}>{children}</SafeAreaView>
      </View>
    </Animated.View>
  );
};
