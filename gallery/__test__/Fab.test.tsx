import { act, fireEvent } from '@testing-library/react-native';
import FabScreen from '../screens/Fab';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Fab gallery screen (%s design)', design => {
  it('reports the pressed floating buttons', () => {
    const { getByTestId } = renderScreen(FabScreen, { design });

    expect(getByTestId('fab-positions-last').props.children).toBe('none');
    fireEvent.press(getByTestId('fab-left'), nativeEvent);
    fireEvent.press(getByTestId('fab-right'), nativeEvent);
    expect(getByTestId('fab-positions-last').props.children).toBe('right');
    expect(getByTestId('fab-positions-count').props.children).toBe('2');
  });

  it('presses the sizes, colors and extended buttons', () => {
    const { getByTestId } = renderScreen(FabScreen, { design });

    fireEvent.press(getByTestId('fab-size-large'), nativeEvent);
    expect(getByTestId('fab-sizes-last').props.children).toBe('large');
    fireEvent.press(getByTestId('fab-color-error'), nativeEvent);
    expect(getByTestId('fab-colors-last').props.children).toBe('error');
    fireEvent.press(getByTestId('fab-extended-label'), nativeEvent);
    expect(getByTestId('fab-extended-last').props.children).toBe('label-only');
  });

  it('ignores presses on disabled buttons', () => {
    const { getByTestId } = renderScreen(FabScreen, { design });

    fireEvent.press(getByTestId('fab-disabled'), nativeEvent);
    fireEvent.press(getByTestId('fab-disabled-extended'), nativeEvent);
    expect(getByTestId('fab-disabled-count').props.children).toBe('0');
  });
});
