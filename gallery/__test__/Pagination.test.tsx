import { act, fireEvent } from '@testing-library/react-native';
import PaginationScreen from '../screens/Pagination';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Pagination gallery screen (%s design)', design => {
  it('changes the page from the items and from the Previous / Next buttons', () => {
    const { getByTestId, queryByTestId } = renderScreen(PaginationScreen, { design });

    expect(getByTestId('pagination-basic-page').props.children).toBe('1');
    expect(queryByTestId('pagination-basic-item-6')).toBeNull();

    fireEvent.press(getByTestId('pagination-basic-item-3'), nativeEvent);
    expect(getByTestId('pagination-basic-page').props.children).toBe('3');
    expect(getByTestId('pagination-basic-changes').props.children).toBe('1');

    fireEvent.press(getByTestId('pagination-basic-next'), nativeEvent);
    fireEvent.press(getByTestId('pagination-basic-next'), nativeEvent);
    expect(getByTestId('pagination-basic-page').props.children).toBe('5');
    expect(getByTestId('pagination-basic-changes').props.children).toBe('1');
    expect(getByTestId('pagination-basic-item-6')).toBeTruthy();

    fireEvent.press(getByTestId('pagination-basic-item-10'), nativeEvent);
    expect(getByTestId('pagination-basic-page').props.children).toBe('10');
    fireEvent.press(getByTestId('pagination-basic-prev'), nativeEvent);
    expect(getByTestId('pagination-basic-page').props.children).toBe('9');
  });

  it('starts at the given page and ignores presses when disabled', () => {
    const { getByTestId } = renderScreen(PaginationScreen, { design });

    expect(getByTestId('pagination-short-page').props.children).toBe('3');
    fireEvent.press(getByTestId('pagination-short-item-5'), nativeEvent);
    expect(getByTestId('pagination-short-page').props.children).toBe('5');

    fireEvent.press(getByTestId('pagination-disabled-item-4'), nativeEvent);
    expect(getByTestId('pagination-disabled-page').props.children).toBe('1');
  });
});
