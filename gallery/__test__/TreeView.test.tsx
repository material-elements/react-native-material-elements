import { act, fireEvent } from '@testing-library/react-native';
import TreeViewScreen from '../screens/TreeView';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('TreeView gallery screen (%s design)', design => {
  it('expands and collapses a node and reports the toggle', () => {
    const { getByTestId, getByText, queryByText } = renderScreen(TreeViewScreen, { design });

    expect(getByText('Resume.pdf')).toBeTruthy();
    expect(getByTestId('tree-view-last-toggle').props.children).toBe('none');
    fireEvent.press(getByTestId('tree-view-basic-item-documents'));
    expect(getByTestId('tree-view-last-toggle').props.children).toBe('documents:collapsed');
    expect(queryByText('Resume.pdf')).toBeNull();
    fireEvent.press(getByTestId('tree-view-basic-item-documents'));
    expect(getByTestId('tree-view-last-toggle').props.children).toBe('documents:expanded');
  });

  it('reports the single and multiple selection', () => {
    const { getByTestId } = renderScreen(TreeViewScreen, { design });

    fireEvent.press(getByTestId('tree-view-single-item-notes'));
    fireEvent.press(getByTestId('tree-view-single-item-beach'));
    expect(getByTestId('tree-view-single-selected').props.children).toBe('beach');

    fireEvent.press(getByTestId('tree-view-multiple-item-notes'));
    fireEvent.press(getByTestId('tree-view-multiple-item-beach'));
    expect(getByTestId('tree-view-multiple-selected').props.children).toBe('notes,beach');
  });

  it('expands and collapses the controlled tree', () => {
    const { getByTestId, queryByTestId } = renderScreen(TreeViewScreen, { design });

    expect(getByTestId('tree-view-expanded').props.children).toBe('pictures');
    fireEvent.press(getByTestId('tree-view-expand-all'), nativeEvent);
    expect(getByTestId('tree-view-expanded').props.children).toBe('documents,invoices,pictures');
    expect(queryByTestId('tree-view-controlled-item-march')).toBeTruthy();
    fireEvent.press(getByTestId('tree-view-collapse-all'), nativeEvent);
    expect(queryByTestId('tree-view-controlled-item-beach')).toBeNull();
    fireEvent.press(getByTestId('tree-view-controlled-item-pictures'));
    expect(getByTestId('tree-view-expanded').props.children).toBe('pictures');
  });
});
