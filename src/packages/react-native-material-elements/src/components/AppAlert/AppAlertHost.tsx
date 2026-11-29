import React, { useEffect, useRef, useState } from 'react';
import { Alert, DeviceEventEmitter } from 'react-native';
import { Design, useDesign, useIOSColors } from '../../libraries';
import { Button } from '../Button';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '../Dialog';
import { AppAlertPayload, registerAppAlertHost, SHOW_APP_ALERT } from './AppAlert';

export interface AppAlertHostProps {
  /**
   * Visual design of the alerts shown by `appAlert`, takes precedence over the `design` option of the alert and the ThemeProvider.
   * Only the `ios` design is drawn by the host (iOS Human Interface UIAlertController look), `material` keeps the native alert.
   */
  design?: Design;
}

/**
 * Mount once near the app root (inside the ThemeProvider). On Android it renders `appAlert` calls in the iOS alert style
 * when the resolved design is `ios`, other alerts keep using the native alert dialog.
 */
export const AppAlertHost: React.FC<AppAlertHostProps> = ({ design: designProp }) => {
  const themeDesign = useDesign(designProp);
  const iosColors = useIOSColors();
  const designRef = useRef({ designProp, themeDesign });
  const [visible, setVisible] = useState(false);
  const [payload, setPayload] = useState<AppAlertPayload | null>(null);

  designRef.current = { designProp, themeDesign };

  useEffect(() => {
    const unregister = registerAppAlertHost();
    const subscription = DeviceEventEmitter.addListener(SHOW_APP_ALERT, (alert: AppAlertPayload) => {
      const { designProp: hostDesign, themeDesign: resolvedDesign } = designRef.current;
      const design = hostDesign ?? alert.design ?? resolvedDesign;

      if (design === 'ios') {
        setPayload(alert);
        setVisible(true);
      } else {
        Alert.alert(alert.title, alert.message, alert.buttons, alert.options);
      }
    });

    return () => {
      subscription.remove();
      unregister();
    };
  }, []);

  const dismiss = () => {
    setVisible(false);
    payload?.options?.onDismiss?.();
  };

  const onBackdropPress = () => {
    if (payload?.options?.cancelable !== false) {
      dismiss();
    }
  };

  const buttons = payload?.buttons?.length ? payload.buttons : [{ text: 'OK' }];

  return (
    <Dialog design="ios" visible={visible} onClose={onBackdropPress} onRequestClose={onBackdropPress}>
      {payload?.title ? <DialogTitle>{payload.title}</DialogTitle> : null}
      {payload?.message ? (
        <DialogContent>
          <DialogContentText>{payload.message}</DialogContentText>
        </DialogContent>
      ) : null}
      <DialogActions>
        {buttons.map((button, index) => (
          <Button
            key={`${button.text}-${index}`}
            label={button.text}
            labelStyles={button.style === 'destructive' ? { color: iosColors.red } : undefined}
            onPress={() => {
              setVisible(false);
              button.onPress?.();
            }}
          />
        ))}
      </DialogActions>
    </Dialog>
  );
};
