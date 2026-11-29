import { act, fireEvent } from '@testing-library/react-native';
import ButtonScreen from '../screens/Button';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Button gallery screen (%s design)', design => {
  it('shows the live values', () => {
    const { getByTestId } = renderScreen(ButtonScreen, { design });

    expect(getByTestId('button-pressed').props.children).toBe('0');
    fireEvent.press(getByTestId('button-contained'), nativeEvent);
    expect(getByTestId('button-pressed').props.children).toBe('1');
  });

  it('reports the last pressed button of every demo', () => {
    const { getByTestId } = renderScreen(ButtonScreen, { design });

    expect(getByTestId('button-variations-last').props.children).toBe('none');
    fireEvent.press(getByTestId('button-outlined'), nativeEvent);
    fireEvent.press(getByTestId('button-text'), nativeEvent);
    expect(getByTestId('button-variations-last').props.children).toBe('text');
    expect(getByTestId('button-variations-count').props.children).toBe('2');

    fireEvent.press(getByTestId('button-color-outlined-error'), nativeEvent);
    expect(getByTestId('button-colors-outlined-last').props.children).toBe('error');

    fireEvent.press(getByTestId('button-size-contained-large'), nativeEvent);
    expect(getByTestId('button-sizes-last').props.children).toBe('contained-large');

    fireEvent.press(getByTestId('button-end-icon'), nativeEvent);
    expect(getByTestId('button-icons-last').props.children).toBe('end-icon');

    fireEvent.press(getByTestId('button-icon-square'), nativeEvent);
    expect(getByTestId('button-icon-button-last').props.children).toBe('square');

    fireEvent.press(getByTestId('button-full-width'), nativeEvent);
    expect(getByTestId('button-full-width-last').props.children).toBe('contained');
  });

  it('does not press disabled buttons', () => {
    const { getByTestId } = renderScreen(ButtonScreen, { design });

    fireEvent.press(getByTestId('button-disabled-contained'), nativeEvent);
    expect(getByTestId('button-disabled-presses').props.children).toBe('0');
  });

  it('disables the buttons while loading', () => {
    const { getByTestId, queryAllByTestId } = renderScreen(ButtonScreen, { design });

    expect(queryAllByTestId('button-loader')).toHaveLength(0);
    fireEvent(getByTestId('button-loading-toggle'), 'press');
    expect(getByTestId('button-loading-value').props.children).toBe('on');
    expect(queryAllByTestId('button-loader').length).toBeGreaterThan(0);

    fireEvent.press(getByTestId('button-loading-contained'), nativeEvent);
    expect(getByTestId('button-loading-presses').props.children).toBe('0');
  });

  it('toggles the switch', () => {
    const { getByTestId } = renderScreen(ButtonScreen, { design });

    expect(getByTestId('button-switch-value').props.children).toBe('off');
    fireEvent.press(getByTestId('button-switch'));
    expect(getByTestId('button-switch-value').props.children).toBe('on');
  });
});
