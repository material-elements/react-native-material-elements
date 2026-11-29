import { act, cleanup, fireEvent } from '@testing-library/react-native';
import AlertScreen from '../screens/Alert';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('Alert gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('renders the variants and counts the action presses', () => {
    const { getByTestId } = renderScreen(AlertScreen, { design });

    expect(getByTestId('alert-filled-success')).toBeTruthy();
    expect(getByTestId('alert-ghost-lightGray')).toBeTruthy();
    expect(getByTestId('alert-action-count').props.children).toBe('0');

    press(getByTestId('alert-action'));
    press(getByTestId('alert-action-retry'));

    expect(getByTestId('alert-action-count').props.children).toBe('2');
    expect(getByTestId('alert-last-action').props.children).toBe('retry');
  });

  it('dismisses the alert and shows it again', () => {
    const { getByTestId, queryByTestId } = renderScreen(AlertScreen, { design });

    expect(getByTestId('alert-dismissed').props.children).toBe('false');
    press(getByTestId('alert-dismiss'));

    expect(getByTestId('alert-dismissed').props.children).toBe('true');
    expect(queryByTestId('alert-dismissible')).toBeNull();

    press(getByTestId('alert-reset'));
    expect(getByTestId('alert-dismissible')).toBeTruthy();
  });
});
