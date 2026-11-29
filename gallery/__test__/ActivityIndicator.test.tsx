import { act, cleanup, fireEvent } from '@testing-library/react-native';
import ActivityIndicatorScreen from '../screens/ActivityIndicator';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('ActivityIndicator gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('renders every size and variant', () => {
    const { getByTestId } = renderScreen(ActivityIndicatorScreen, { design });

    ['small', 'large', 'primary', 'lightGray', 'color'].forEach(name => {
      expect(getByTestId(`activity-indicator-${name}`)).toBeTruthy();
    });
  });

  it('stops and starts the controlled indicator', () => {
    const { getByTestId, queryByTestId } = renderScreen(ActivityIndicatorScreen, { design });

    expect(getByTestId('activity-indicator-animating').props.children).toBe('true');
    expect(getByTestId('activity-indicator-controlled').props.animating).toBe(true);

    press(getByTestId('activity-indicator-toggle'));
    expect(getByTestId('activity-indicator-animating').props.children).toBe('false');
    expect(getByTestId('activity-indicator-hidden-label')).toBeTruthy();

    press(getByTestId('activity-indicator-toggle-hides'));
    expect(getByTestId('activity-indicator-hides').props.children).toBe('false');
    expect(queryByTestId('activity-indicator-hidden-label')).toBeNull();

    press(getByTestId('activity-indicator-toggle'));
    expect(getByTestId('activity-indicator-controlled').props.animating).toBe(true);
  });
});
