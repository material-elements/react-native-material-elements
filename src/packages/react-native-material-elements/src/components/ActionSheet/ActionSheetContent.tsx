import React, { forwardRef, useCallback, useMemo } from 'react';
import { SafeAreaView, View } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { ActionSheetOption, ActionSheetProps } from './ActionSheet.types';
import { iosGroupStyle, materialHandleStyle, materialSheetStyle, styles } from './ActionSheet.styles';
import { ActionSheetHeader } from './ActionSheetHeader';
import { ActionSheetOptionRow } from './ActionSheetOptionRow';
import { ActionSheetRow } from './ActionSheetRow';
import { Design } from '../../libraries/themes/design';

type ActionSheetContentProps = Omit<ActionSheetProps, 'visible' | 'dismissOnBackdropPress' | 'design' | 'testID'> & {
  design: Design;
  testID: string;
};

export const ActionSheetContent = forwardRef<View, ActionSheetContentProps>(
  (
    {
      onClose,
      title,
      message,
      options = [],
      cancelLabel = 'Cancel',
      showCancel,
      closeOnOptionPress = true,
      style,
      sx,
      testID,
      design,
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

    const isIOS = design === 'ios';
    const hasHeader = Boolean(title || message);
    const cancelVisible = showCancel ?? isIOS;

    const close = useCallback(() => onClose?.(), [onClose]);

    const pressOption = useCallback(
      (option: ActionSheetOption) => {
        if (option.disabled) {
          return;
        }
        if (closeOnOptionPress) {
          onClose?.();
        }
        option.onPress?.();
      },
      [closeOnOptionPress, onClose],
    );

    const optionRows = options.map((option, index) => (
      <ActionSheetOptionRow
        key={option.testID ?? `${testID}-option-${index}`}
        option={option}
        design={design}
        colors={colors}
        iosColors={iosColors}
        onSelect={pressOption}
        testID={option.testID ?? `${testID}-option-${index}`}
        separator={isIOS ? hasHeader || index > 0 : false}
      />
    ));

    const cancelRow = cancelVisible ? (
      <ActionSheetRow
        label={cancelLabel}
        design={design}
        colors={colors}
        iosColors={iosColors}
        onPress={close}
        testID={`${testID}-cancel`}
        bold={isIOS}
        separator={!isIOS && options.length > 0}
      />
    ) : null;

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

    if (isIOS) {
      return (
        <SafeAreaView>
          <View ref={ref} testID={testID} style={[styles.iosWrapper, style, sxStyle]} {...props}>
            <View style={[styles.iosGroup, iosGroupStyle(iosColors)]}>
              {header}
              {optionRows}
            </View>
            {cancelRow ? (
              <View style={[styles.iosGroup, styles.iosCancelGroup, iosGroupStyle(iosColors)]}>{cancelRow}</View>
            ) : null}
          </View>
        </SafeAreaView>
      );
    }

    return (
      <View ref={ref} testID={testID} style={[styles.materialSheet, materialSheetStyle(colors), style, sxStyle]} {...props}>
        <View style={[styles.materialHandle, materialHandleStyle(colors)]} />
        {header}
        <SafeAreaView>
          {optionRows}
          {cancelRow}
        </SafeAreaView>
      </View>
    );
  },
);

ActionSheetContent.displayName = 'ActionSheetContent';
