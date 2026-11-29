import { Alert, AlertButton } from 'react-native';
import { act, cleanup, fireEvent } from '@testing-library/react-native';
import AppAlertScreen from '../screens/AppAlert';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('AppAlert gallery screen (%s design)', design => {
  let alertSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  });

  afterEach(() => {
    alertSpy.mockRestore();
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  const lastButtons = (): AlertButton[] => alertSpy.mock.calls[alertSpy.mock.calls.length - 1][2];

  it('shows the alert and reports the pressed button', () => {
    const { getByTestId } = renderScreen(AppAlertScreen, { design });

    press(getByTestId('app-alert-default'));
    expect(alertSpy).toHaveBeenCalledWith('Delete item', 'This action cannot be undone.', expect.any(Array), undefined);
    expect(getByTestId('app-alert-shown').props.children).toBe('1');
    expect(lastButtons().map(button => button.text)).toEqual(['Cancel', 'OK']);

    act(() => lastButtons()[1].onPress?.());
    expect(getByTestId('app-alert-result').props.children).toBe('confirm');

    act(() => lastButtons()[0].onPress?.());
    expect(getByTestId('app-alert-result').props.children).toBe('cancel');
  });

  it('supports a single button and custom buttons', () => {
    const { getByTestId } = renderScreen(AppAlertScreen, { design });

    press(getByTestId('app-alert-single'));
    expect(lastButtons().map(button => button.text)).toEqual(['Got it']);
    act(() => lastButtons()[0].onPress?.());
    expect(getByTestId('app-alert-result').props.children).toBe('got-it');

    press(getByTestId('app-alert-custom'));
    expect(lastButtons().map(button => button.style)).toEqual([undefined, 'destructive', undefined]);
    act(() => lastButtons()[1].onPress?.());
    expect(getByTestId('app-alert-result').props.children).toBe('discard');
    expect(getByTestId('app-alert-shown').props.children).toBe('2');
  });
});
