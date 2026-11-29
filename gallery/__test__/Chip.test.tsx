import { act, fireEvent } from '@testing-library/react-native';
import ChipScreen from '../screens/Chip';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Chip gallery screen (%s design)', design => {
  it('reports the pressed chips', () => {
    const { getByTestId } = renderScreen(ChipScreen, { design });

    expect(getByTestId('chip-variants-count').props.children).toBe('0');
    fireEvent.press(getByTestId('chip-filled'), nativeEvent);
    fireEvent.press(getByTestId('chip-color-outlined-error'), nativeEvent);
    expect(getByTestId('chip-variants-last').props.children).toBe('filled');
    expect(getByTestId('chip-variants-count').props.children).toBe('1');
    expect(getByTestId('chip-colors-outlined-last').props.children).toBe('error');
  });

  it('toggles the filter chips', () => {
    const { getByTestId } = renderScreen(ChipScreen, { design });

    fireEvent.press(getByTestId('chip-filter-music'), nativeEvent);
    fireEvent.press(getByTestId('chip-filter-books'), nativeEvent);
    expect(getByTestId('chip-selected').props.children).toBe('Music,Books');
    fireEvent.press(getByTestId('chip-filter-music'), nativeEvent);
    expect(getByTestId('chip-selected').props.children).toBe('Books');
  });

  it('deletes a chip through its end icon and resets', () => {
    const { getByTestId, queryByTestId } = renderScreen(ChipScreen, { design });

    fireEvent.press(getByTestId('chip-tag-native-delete'));
    expect(getByTestId('chip-deleted').props.children).toBe('Native');
    expect(getByTestId('chip-tags').props.children).toBe('React,Material');
    expect(queryByTestId('chip-tag-native')).toBeNull();

    fireEvent.press(getByTestId('chip-reset'), nativeEvent);
    expect(getByTestId('chip-tags').props.children).toBe('React,Native,Material');
    expect(getByTestId('chip-deleted').props.children).toBe('none');
  });

  it('ignores presses on disabled chips', () => {
    const { getByTestId } = renderScreen(ChipScreen, { design });

    fireEvent.press(getByTestId('chip-disabled-filled'), nativeEvent);
    expect(getByTestId('chip-disabled-presses').props.children).toBe('0');
  });
});
