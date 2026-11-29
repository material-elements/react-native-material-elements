import { act, fireEvent, within } from '@testing-library/react-native';
import DataTableScreen from '../screens/DataTable';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.clearAllTimers();
});

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

describe.each(designs)('DataTable gallery screen (%s design)', design => {
  it('sorts by a header and reports the sort', () => {
    const { getByTestId } = renderScreen(DataTableScreen, { design });

    expect(getByTestId('data-table-sortable-sort').props.children).toBe('none');
    fireEvent.press(getByTestId('data-table-sortable-header-salary'));
    expect(getByTestId('data-table-sortable-sort').props.children).toBe('salary asc');
    fireEvent.press(getByTestId('data-table-sortable-header-salary'));
    expect(getByTestId('data-table-sortable-sort').props.children).toBe('salary desc');
    expect(getByTestId('data-table-sortable-changes').props.children).toBe('2');
  });

  it('selects rows and every row with the header checkbox', () => {
    const { getByTestId } = renderScreen(DataTableScreen, { design });

    expect(getByTestId('data-table-selectable-keys').props.children).toBe('2');
    fireEvent.press(getByTestId('data-table-selectable-select-4'));
    expect(getByTestId('data-table-selectable-keys').props.children).toBe('2,4');
    fireEvent.press(getByTestId('data-table-selectable-select-all'));
    expect(getByTestId('data-table-selectable-keys').props.children).toBe('2,4,1,3');
    fireEvent.press(getByTestId('data-table-selectable-select-all'));
    expect(getByTestId('data-table-selectable-keys').props.children).toBe('none');
  });

  it('paginates the rows', () => {
    const { getByTestId, getByText, queryByTestId } = renderScreen(DataTableScreen, { design });

    expect(getByTestId('data-table-paginated-range').props.children).toBe('1–3 of 7');
    expect(queryByTestId('data-table-paginated-row-6')).toBeNull();
    fireEvent(within(getByTestId('data-table-paginated-pagination')).getByText('2'), 'press', nativeEvent);
    expect(getByTestId('data-table-paginated-page').props.children).toBe('2');
    expect(getByTestId('data-table-paginated-range').props.children).toBe('4–6 of 7');
  });

  it('reports the pressed row and shows the empty text', () => {
    const { getByTestId, getByText } = renderScreen(DataTableScreen, { design });

    fireEvent.press(getByTestId('data-table-rows-row-2'));
    expect(getByTestId('data-table-rows-pressed').props.children).toBe('alice Smith');
    expect(getByText('No employees found')).toBeTruthy();
  });
});
