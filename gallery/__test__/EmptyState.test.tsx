import { act, fireEvent } from '@testing-library/react-native';
import EmptyStateScreen from '../screens/EmptyState';
import { designs, renderScreen } from './renderScreen';

const nativeEvent = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('EmptyState gallery screen (%s design)', design => {
  it('renders the slots and reports the pressed action', () => {
    const { getByTestId, getByText } = renderScreen(EmptyStateScreen, { design });

    expect(getByText('No messages yet')).toBeTruthy();
    expect(getByTestId('empty-state-action').props.children).toBe('none');
    fireEvent.press(getByTestId('empty-state-full-primary'), nativeEvent);
    expect(getByTestId('empty-state-action').props.children).toBe('compose');
    fireEvent.press(getByTestId('empty-state-full-secondary'), nativeEvent);
    expect(getByTestId('empty-state-action').props.children).toBe('learn-more');
    expect(getByTestId('empty-state-presses').props.children).toBe('2');
  });

  it('renders the size variations without actions', () => {
    const { getByTestId, queryByTestId } = renderScreen(EmptyStateScreen, { design });

    expect(getByTestId('empty-state-small-title')).toBeTruthy();
    expect(queryByTestId('empty-state-minimal-actions')).toBeNull();
  });
});
