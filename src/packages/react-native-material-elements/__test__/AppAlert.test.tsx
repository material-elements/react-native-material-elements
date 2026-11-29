import { Alert, DeviceEventEmitter, Platform, StyleSheet } from 'react-native';
import { appAlert, AppAlertHost, AppAlertPayload, SHOW_APP_ALERT } from '../src';
import { act, fireEvent, render } from './test-utils';

jest.spyOn(Alert, 'alert').mockImplementation(jest.fn());

describe('appAlert', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should include cancel button when showCancelButton is true', () => {
    const onCancel = jest.fn();

    appAlert({
      showCancelButton: true,
      onCancel,
    });

    expect(Alert.alert).toHaveBeenCalledWith(
      'Alert',
      'Default message',
      [
        { text: 'Cancel', onPress: onCancel, style: 'cancel' },
        { text: 'OK', onPress: undefined },
      ],
      undefined,
    );
  });

  it('should exclude cancel button when showCancelButton is false', () => {
    appAlert({
      showCancelButton: false,
    });

    expect(Alert.alert).toHaveBeenCalledWith('Alert', 'Default message', [{ text: 'OK', onPress: undefined }], undefined);
  });

  it('should call Alert.alert with custom button texts', () => {
    appAlert({
      confirmText: 'Yes',
      cancelText: 'No',
    });

    expect(Alert.alert).toHaveBeenCalledWith(
      'Alert',
      'Default message',
      [
        { text: 'No', onPress: undefined, style: 'cancel' },
        { text: 'Yes', onPress: undefined },
      ],
      undefined,
    );
  });

  it('should call Alert.alert with custom onConfirm and onCancel handlers', () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();

    appAlert({
      onConfirm,
      onCancel,
    });

    const buttons = (Alert.alert as jest.Mock).mock.calls[0][2];

    expect(buttons[0].onPress).toBe(onCancel);
    expect(buttons[1].onPress).toBe(onConfirm);
  });

  it('should use custom buttons if provided (overrides everything else)', () => {
    const customButtons = [
      { text: 'Yes', onPress: jest.fn() },
      { text: 'No', onPress: jest.fn() },
    ];

    appAlert({
      buttons: customButtons,
      title: 'Custom',
      message: 'With custom buttons',
    });

    expect(Alert.alert).toHaveBeenCalledWith('Custom', 'With custom buttons', customButtons, undefined);
  });

  it('should pass additional native alert options', () => {
    appAlert({
      options: { cancelable: false },
    });

    expect(Alert.alert).toHaveBeenCalledWith(
      'Alert',
      'Default message',
      [
        { text: 'Cancel', onPress: undefined, style: 'cancel' },
        { text: 'OK', onPress: undefined },
      ],
      { cancelable: false },
    );
  });
});

describe('AppAlertHost', () => {
  let listener: (payload: AppAlertPayload) => void;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.replaceProperty(Platform, 'OS', 'android');
    jest.spyOn(DeviceEventEmitter, 'addListener').mockImplementation(((_event: string, callback: typeof listener) => {
      listener = callback;
      return { remove: jest.fn() };
    }) as any);
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
    jest.restoreAllMocks();
    consoleErrorSpy.mockRestore();
    jest.spyOn(Alert, 'alert').mockImplementation(jest.fn());
  });

  const payload: AppAlertPayload = {
    title: 'Delete',
    message: 'Are you sure?',
    buttons: [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: jest.fn() },
    ],
  };

  it('should hand the alert over to the host on android instead of the native alert', () => {
    const emitSpy = jest.spyOn(DeviceEventEmitter, 'emit').mockImplementation(jest.fn());
    const { unmount } = render(<AppAlertHost />);

    appAlert({ title: 'Hello', design: 'ios' });

    expect(emitSpy).toHaveBeenCalledWith(SHOW_APP_ALERT, expect.objectContaining({ title: 'Hello', design: 'ios' }));
    expect(Alert.alert).not.toHaveBeenCalled();
    unmount();

    appAlert({ title: 'Hello' });
    expect(Alert.alert).toHaveBeenCalledTimes(1);
  });

  it('should render the ios alert when the design resolves to ios', () => {
    const { queryByText, getByText, getAllByText } = render(<AppAlertHost />, { themeProps: { design: 'ios' } });
    expect(queryByText('Delete')).toBeNull();

    act(() => listener(payload));

    expect(getAllByText('Delete')).toHaveLength(2);
    expect(getByText('Are you sure?')).toBeDefined();
    expect(StyleSheet.flatten(getByText('Cancel').props.style)).toEqual(expect.objectContaining({ fontWeight: '400' }));

    fireEvent.press(getAllByText('Delete')[1], { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(payload.buttons[1].onPress).toHaveBeenCalledTimes(1);
    expect(Alert.alert).not.toHaveBeenCalled();
  });

  it('should fall back to the native alert when the design is material', () => {
    render(<AppAlertHost />);

    act(() => listener(payload));

    expect(Alert.alert).toHaveBeenCalledWith(payload.title, payload.message, payload.buttons, undefined);
  });
});
