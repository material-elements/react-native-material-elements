import React, { forwardRef, useEffect, useMemo, useState } from 'react';
import { Animated, Easing, Modal, Pressable, SafeAreaView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { ActionSheetOption, ActionSheetProps } from './ActionSheet.types';
import { ACTION_SHEET_SCRIM, iosGroupStyle, materialHandleStyle, materialSheetStyle, styles } from './ActionSheet.styles';
import { ActionSheetHeader } from './ActionSheetHeader';
import { ActionSheetRow, ActionSheetRowProps } from './ActionSheetRow';

type RowExtraProps = Pick<ActionSheetRowProps, 'icon' | 'destructive' | 'disabled' | 'separator' | 'bold'>;

/** Keeps the modal mounted while the exit animation runs and exposes the 0 -> 1 enter progress. */
const usePresence = (visible: boolean) => {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(visible);
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      setMounted(true);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible && !mounted) {
      return;
    }
    Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: reduceMotion ? 0 : visible ? 250 : 200,
      easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && !visible) {
        setMounted(false);
      }
    });
  }, [visible, mounted, progress, reduceMotion]);

  return { mounted, progress };
};

export const ActionSheet = forwardRef<View, ActionSheetProps>(
  (
    {
      visible,
      onClose,
      title,
      message,
      options = [],
      cancelLabel = 'Cancel',
      showCancel,
      dismissOnBackdropPress = true,
      closeOnOptionPress = true,
      style,
      sx,
      testID = 'action-sheet',
      design: designProp,
      ...props
    },
    ref,
  ) => {
    const design = useDesign(designProp);
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const { height: windowHeight } = useWindowDimensions();
    const { mounted, progress } = usePresence(visible);
    const [sheetHeight, setSheetHeight] = useState(0);
    const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

    const isIOS = design === 'ios';
    const hasHeader = Boolean(title || message);
    const cancelVisible = showCancel ?? isIOS;
    const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [sheetHeight || windowHeight, 0] });

    const close = () => onClose?.();

    const pressOption = (option: ActionSheetOption) => {
      if (option.disabled) {
        return;
      }
      if (closeOnOptionPress) {
        onClose?.();
      }
      option.onPress?.();
    };

    const renderRow = (label: string, onPress: () => void, rowTestID: string, extra: RowExtraProps) => (
      <ActionSheetRow
        key={rowTestID}
        label={label}
        design={design}
        colors={colors}
        iosColors={iosColors}
        onPress={onPress}
        testID={rowTestID}
        {...extra}
      />
    );

    const optionRows = options.map((option, index) =>
      renderRow(option.label, () => pressOption(option), option.testID ?? `${testID}-option-${index}`, {
        icon: option.icon,
        destructive: option.destructive,
        disabled: option.disabled,
        separator: isIOS ? hasHeader || index > 0 : false,
      }),
    );

    const cancelRow = cancelVisible
      ? renderRow(cancelLabel, close, `${testID}-cancel`, { bold: isIOS, separator: !isIOS && options.length > 0 })
      : null;

    const header = hasHeader ? (
      <ActionSheetHeader
        title={title}
        message={message}
        design={design}
        colors={colors}
        iosColors={iosColors}
        separator={options.length > 0}
        testID={testID}
      />
    ) : null;

    const sheet = isIOS ? (
      <SafeAreaView>
        <View ref={ref} testID={testID} style={[styles.iosWrapper, style, sxStyle]} {...props}>
          <View style={[styles.iosGroup, iosGroupStyle(iosColors)]}>
            {header}
            {optionRows}
          </View>
          {cancelRow ? <View style={[styles.iosGroup, styles.iosCancelGroup, iosGroupStyle(iosColors)]}>{cancelRow}</View> : null}
        </View>
      </SafeAreaView>
    ) : (
      <View ref={ref} testID={testID} style={[styles.materialSheet, materialSheetStyle(colors), style, sxStyle]} {...props}>
        <View style={[styles.materialHandle, materialHandleStyle(colors)]} />
        {header}
        <SafeAreaView>
          {optionRows}
          {cancelRow}
        </SafeAreaView>
      </View>
    );

    return (
      <Modal transparent statusBarTranslucent animationType="none" visible={mounted} onRequestClose={close}>
        <View style={styles.root} accessibilityViewIsModal testID={`${testID}-root`}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: isIOS ? iosColors.overlay : ACTION_SHEET_SCRIM, opacity: progress },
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
            style={{ transform: [{ translateY }] }}
            onLayout={event => setSheetHeight(event.nativeEvent.layout.height)}>
            {sheet}
          </Animated.View>
        </View>
      </Modal>
    );
  },
);

ActionSheet.displayName = 'ActionSheet';
