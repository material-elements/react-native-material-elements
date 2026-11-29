import { cleanup, fireEvent } from '@testing-library/react-native';
import GridScreen from '../screens/Grid';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) =>
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });

describe.each(designs)('Grid gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('changes the spacing and the column span of the controlled grid', () => {
    const { getByTestId, getByText } = renderScreen(GridScreen, { design });

    expect(getByTestId('grid-spacing').props.children).toBe('8');
    press(getByTestId('grid-spacing-inc'));
    press(getByTestId('grid-spacing-inc'));
    press(getByTestId('grid-spacing-inc'));
    expect(getByTestId('grid-spacing').props.children).toBe('24');
    press(getByTestId('grid-spacing-dec'));
    expect(getByTestId('grid-spacing').props.children).toBe('16');

    expect(getByTestId('grid-size').props.children).toBe('6');
    press(getByTestId('grid-next-size'));
    expect(getByTestId('grid-size').props.children).toBe('8');
    expect(getByText('size 8')).toBeTruthy();
    press(getByTestId('grid-next-size'));
    press(getByTestId('grid-next-size'));
    expect(getByTestId('grid-size').props.children).toBe('4');
  });

  it('switches the columns of the FlatGrid and selects a cell', () => {
    const { getByTestId } = renderScreen(GridScreen, { design });

    expect(getByTestId('grid-flat-columns').props.children).toBe('3');
    expect(getByTestId('grid-flat-item-12')).toBeTruthy();
    press(getByTestId('grid-flat-toggle-columns'));
    expect(getByTestId('grid-flat-columns').props.children).toBe('4');

    expect(getByTestId('grid-flat-selected').props.children).toBe('none');
    fireEvent.press(getByTestId('grid-flat-item-5'));
    expect(getByTestId('grid-flat-selected').props.children).toBe('item-5');
  });
});
