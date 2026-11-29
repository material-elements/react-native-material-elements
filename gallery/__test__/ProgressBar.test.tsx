import { cleanup, fireEvent } from '@testing-library/react-native';
import ProgressBarScreen from '../screens/ProgressBar';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('ProgressBar gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('changes the controlled progress with the buttons and clamps it to 0 - 100%', () => {
    const { getByTestId } = renderScreen(ProgressBarScreen, { design });

    expect(getByTestId('progress-bar-value').props.children).toBe('40%');
    press(getByTestId('progress-bar-inc'));
    press(getByTestId('progress-bar-inc'));
    expect(getByTestId('progress-bar-value').props.children).toBe('60%');
    press(getByTestId('progress-bar-dec'));
    expect(getByTestId('progress-bar-value').props.children).toBe('50%');

    for (let i = 0; i < 10; i++) {
      press(getByTestId('progress-bar-inc'));
    }
    expect(getByTestId('progress-bar-value').props.children).toBe('100%');

    press(getByTestId('progress-bar-reset'));
    expect(getByTestId('progress-bar-value').props.children).toBe('0%');
    press(getByTestId('progress-bar-dec'));
    expect(getByTestId('progress-bar-value').props.children).toBe('0%');
  });

  it('toggles the indeterminate animation', () => {
    const { getByTestId } = renderScreen(ProgressBarScreen, { design });

    expect(getByTestId('progress-bar-indeterminate-value').props.children).toBe('off');
    press(getByTestId('progress-bar-toggle-indeterminate'));
    expect(getByTestId('progress-bar-indeterminate-value').props.children).toBe('on');
    press(getByTestId('progress-bar-toggle-indeterminate'));
    expect(getByTestId('progress-bar-indeterminate-value').props.children).toBe('off');
  });
});
