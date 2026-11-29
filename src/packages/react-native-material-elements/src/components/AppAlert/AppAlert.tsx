import { Alert, AlertOptions, AlertButton, DeviceEventEmitter, Platform } from 'react-native';
import { Design } from '../../libraries/themes/design';

export const SHOW_APP_ALERT = 'SHOW_APP_ALERT';

export interface AppAlertPayload {
  title: string;
  message: string;
  buttons: AlertButton[];
  options?: AlertOptions;
  design?: Design;
}

let hostCount = 0;

/** Registers a mounted `AppAlertHost`, returns the unregister function. */
export const registerAppAlertHost = () => {
  hostCount += 1;
  return () => {
    hostCount -= 1;
  };
};

export interface AppAlertOptions {
  title?: string;
  message?: string;

  /**
   * If you want to define custom buttons manually (overrides confirm/cancel).
   * Example: [{ text: 'Yes' }, { text: 'No' }]
   */
  buttons?: AlertButton[];

  /** Show only one button (confirm) if false */
  showCancelButton?: boolean;

  /** Confirm button text (default: "OK") */
  confirmText?: string;

  /** Cancel button text (default: "Cancel") */
  cancelText?: string;

  /** Called when confirm is pressed */
  onConfirm?: () => void;

  /** Called when cancel is pressed */
  onCancel?: () => void;

  /** Additional native alert options (e.g., cancelable) */
  options?: AlertOptions;

  /**
   * Visual design of the alert. iOS always shows the native UIAlertController. On Android the `ios` design is rendered
   * by the `AppAlertHost` component (when mounted), which also follows the ThemeProvider `design` when this is omitted.
   */
  design?: Design;
}

const presentAlert = ({ title, message, buttons, options, design }: AppAlertPayload) => {
  if (Platform.OS === 'android' && hostCount > 0) {
    DeviceEventEmitter.emit(SHOW_APP_ALERT, { title, message, buttons, options, design });
    return;
  }

  Alert.alert(title, message, buttons, options);
};

export const appAlert = ({
  title = 'Alert',
  message = 'Default message',
  buttons,
  showCancelButton = true,
  confirmText = 'OK',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  options,
  design,
}: AppAlertOptions) => {
  const finalButtons: AlertButton[] = [];

  if (buttons?.length) {
    // If custom buttons are passed, use them directly
    presentAlert({ title, message, buttons, options, design });
    return;
  }

  if (showCancelButton) {
    finalButtons.push({
      text: cancelText,
      onPress: onCancel,
      style: 'cancel',
    });
  }

  finalButtons.push({
    text: confirmText,
    onPress: onConfirm,
  });

  presentAlert({ title, message, buttons: finalButtons, options, design });
};
