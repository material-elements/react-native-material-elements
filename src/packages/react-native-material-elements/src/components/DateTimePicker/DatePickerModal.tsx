import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Text } from '../Typography';
import { DatePicker } from './DatePicker';
import { MODAL_ACTION_HIT_SLOP } from './DatePicker.utils';
import { getPickerPalette, modalStyles } from './DateTimePicker.styles';
import { DatePickerModalProps } from './DateTimePicker.types';
import { isValidDate } from './utils';

type ModalContentProps = Omit<
  DatePickerModalProps,
  'visible' | 'onClose' | 'onConfirm' | 'title' | 'confirmLabel' | 'cancelLabel'
> &
  Pick<DatePickerModalProps, 'onClose' | 'onConfirm' | 'title' | 'confirmLabel' | 'cancelLabel'>;

const DatePickerModalContent = ({
  value,
  onClose,
  onConfirm,
  title = 'Select date',
  confirmLabel,
  cancelLabel = 'Cancel',
  design,
  style,
  testID = 'date-picker-modal-test-id',
  ...props
}: ModalContentProps) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const palette = getPickerPalette(isIOS, themeColors, iosColors);
  const [draft, setDraft] = useState<Date | null>(isValidDate(value) ? value : null);

  const actionStyle = ({ pressed }: { pressed: boolean }) => [
    modalStyles.action,
    isIOS && modalStyles.iosAction,
    pressed && { opacity: isIOS ? IOS_PRESSED_OPACITY : 0.6 },
  ];
  const actionText = [modalStyles.actionText, isIOS && modalStyles.iosActionText, { color: palette.accent }];

  const confirm = () => {
    if (draft) {
      onConfirm?.(draft);
      onClose?.();
    }
  };

  return (
    <View
      testID={`${testID}-card`}
      style={[
        modalStyles.card,
        isIOS ? modalStyles.iosCard : modalStyles.materialCard,
        { backgroundColor: palette.surface },
        StyleSheet.flatten(style),
      ]}>
      <DatePicker
        {...props}
        design={design}
        value={draft}
        onChange={setDraft}
        headerTitle={title}
        testID={testID}
        style={modalStyles.bare}
      />
      <View style={[modalStyles.actions, isIOS && modalStyles.iosActions, isIOS && { borderTopColor: palette.outline }]}>
        <Pressable
          testID={`${testID}-cancel`}
          accessibilityRole="button"
          hitSlop={MODAL_ACTION_HIT_SLOP}
          onPress={onClose}
          style={actionStyle}>
          <Text style={actionText}>{cancelLabel}</Text>
        </Pressable>
        <Pressable
          testID={`${testID}-confirm`}
          accessibilityRole="button"
          accessibilityState={{ disabled: !draft }}
          hitSlop={MODAL_ACTION_HIT_SLOP}
          disabled={!draft}
          onPress={confirm}
          style={state => [actionStyle(state), !draft && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 }]}>
          <Text style={[actionText, isIOS && modalStyles.confirmText]}>{confirmLabel ?? (isIOS ? 'Done' : 'OK')}</Text>
        </Pressable>
      </View>
    </View>
  );
};

/** A `DatePicker` in a centered modal with cancel and confirm buttons. */
export const DatePickerModal = ({ visible = false, onClose, design, ...props }: DatePickerModalProps) => {
  const iosColors = useIOSColors();
  const reduceMotion = useReducedMotion();
  const isIOS = useDesign(design) === 'ios';
  const testID = props.testID ?? 'date-picker-modal-test-id';
  const overlayColor = isIOS ? iosColors.overlay : 'rgba(0,0,0,0.5)';

  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType={reduceMotion ? 'none' : 'fade'}
      visible={visible}
      onRequestClose={onClose}>
      <View
        style={[modalStyles.root, { backgroundColor: overlayColor }]}
        accessibilityViewIsModal
        onAccessibilityEscape={onClose}>
        <Pressable
          style={StyleSheet.absoluteFill}
          testID={`${testID}-backdrop`}
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
        />
        <DatePickerModalContent {...props} testID={testID} design={design} onClose={onClose} />
      </View>
    </Modal>
  );
};
