import React, { forwardRef, useMemo } from 'react';
import { Animated, Modal, Pressable, SafeAreaView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { BOTTOM_SHEET_SCRIM, iosSheetStyle, materialSheetStyle, styles } from './BottomSheet.styles';
import { BottomSheetProps } from './BottomSheet.types';
import { BottomSheetHandle } from './BottomSheetHandle';
import { BottomSheetTitle } from './BottomSheetTitle';
import { useBottomSheetMotion } from './useBottomSheetMotion';
import { useSnapHeights } from './useSnapHeights';

export const BottomSheet = forwardRef<View, BottomSheetProps>(
  (
    {
      visible,
      onClose,
      snapPoints,
      initialSnapIndex,
      onSnapChange,
      dismissOnBackdropPress = true,
      swipeToDismiss,
      showHandle,
      title,
      children,
      style,
      sx,
      testID = 'bottom-sheet',
      design: designProp,
      ...props
    },
    ref,
  ) => {
    const design = useDesign(designProp);
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const { height: windowHeight } = useWindowDimensions();
    const isIOS = design === 'ios';

    const { sheetHeight, positions } = useSnapHeights(snapPoints, windowHeight);
    const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

    const { mounted, translateY, panHandlers, stepSnap } = useBottomSheetMotion({
      visible,
      positions,
      sheetHeight,
      initialIndex: initialSnapIndex,
      swipeToDismiss,
      onClose,
      onSnapChange,
    });

    const close = () => onClose?.();
    const backdropOpacity = translateY.interpolate({ inputRange: [0, sheetHeight], outputRange: [1, 0], extrapolate: 'clamp' });

    return (
      <Modal transparent statusBarTranslucent animationType="none" visible={mounted} onRequestClose={close}>
        <View style={styles.root} accessibilityViewIsModal onAccessibilityEscape={close} testID={`${testID}-root`}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: isIOS ? iosColors.overlay : BOTTOM_SHEET_SCRIM, opacity: backdropOpacity },
            ]}>
            <Pressable
              testID={`${testID}-backdrop`}
              style={StyleSheet.absoluteFill}
              accessible={dismissOnBackdropPress}
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={dismissOnBackdropPress ? close : undefined}
            />
          </Animated.View>
          <Animated.View
            testID={`${testID}-wrapper`}
            style={[styles.wrapper, { height: sheetHeight, transform: [{ translateY }] }]}
            {...panHandlers}>
            <View
              ref={ref}
              testID={testID}
              role="dialog"
              style={[
                styles.sheet,
                isIOS ? iosSheetStyle(iosColors) : [styles.materialSheet, materialSheetStyle(colors)],
                style,
                sxStyle,
              ]}
              {...props}>
              <BottomSheetHandle isIOS={isIOS} testID={testID} showHandle={showHandle} onStep={stepSnap} />
              <BottomSheetTitle design={design} testID={testID} title={title} />
              <SafeAreaView style={styles.content}>{children}</SafeAreaView>
            </View>
          </Animated.View>
        </View>
      </Modal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';
