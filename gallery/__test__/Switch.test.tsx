import { act, fireEvent } from '@testing-library/react-native';
import SwitchScreen from '../screens/Switch';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Switch gallery screen (%s design)', design => {
  it('toggles the basic switch and counts the toggles', () => {
    const { getByTestId } = renderScreen(SwitchScreen, { design });

    expect(getByTestId('switch-basic-value').props.children).toBe('off');
    fireEvent.press(getByTestId('switch-basic'));
    expect(getByTestId('switch-basic-value').props.children).toBe('on');
    expect(getByTestId('switch-toggles').props.children).toBe('1');
    fireEvent.press(getByTestId('switch-basic'));
    expect(getByTestId('switch-basic-value').props.children).toBe('off');
    expect(getByTestId('switch-toggles').props.children).toBe('2');
  });

  it('toggles the variants, sizes and the android type independently', () => {
    const { getByTestId } = renderScreen(SwitchScreen, { design });

    fireEvent.press(getByTestId('switch-variant-primary'));
    expect(getByTestId('switch-variant-primary-value').props.children).toBe('off');
    fireEvent.press(getByTestId('switch-size-large'));
    expect(getByTestId('switch-size-large-value').props.children).toBe('off');
    fireEvent.press(getByTestId('switch-android'));
    expect(getByTestId('switch-android-value').props.children).toBe('on');
    expect(getByTestId('switch-basic-value').props.children).toBe('off');
  });

  it('ignores presses on disabled switches', () => {
    const { getByTestId } = renderScreen(SwitchScreen, { design });

    fireEvent.press(getByTestId('switch-disabled-off'));
    fireEvent.press(getByTestId('switch-disabled-on'));
    expect(getByTestId('switch-disabled-toggles').props.children).toBe('0');
  });

  it('resets the values', () => {
    const { getByTestId } = renderScreen(SwitchScreen, { design });

    fireEvent.press(getByTestId('switch-basic'));
    fireEvent.press(getByTestId('switch-reset'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('switch-basic-value').props.children).toBe('off');
    expect(getByTestId('switch-toggles').props.children).toBe('0');
  });
});
