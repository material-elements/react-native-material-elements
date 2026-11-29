import { act, fireEvent } from '@testing-library/react-native';
import SearchBarScreen from '../screens/SearchBar';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('SearchBar gallery screen (%s design)', design => {
  it('shows the typed text, submits it and clears it', () => {
    const { getByTestId, queryByTestId } = renderScreen(SearchBarScreen, { design });

    expect(getByTestId('search-bar-basic-text').props.children).toBe('(empty)');
    expect(queryByTestId('search-bar-basic-clear-button')).toBeNull();

    fireEvent.changeText(getByTestId('search-bar-basic-input'), 'jazz');
    expect(getByTestId('search-bar-basic-text').props.children).toBe('jazz');

    fireEvent(getByTestId('search-bar-basic-input'), 'submitEditing', { nativeEvent: { text: 'jazz' } });
    expect(getByTestId('search-bar-basic-submitted').props.children).toBe('jazz');

    fireEvent.press(getByTestId('search-bar-basic-clear-button'));
    expect(getByTestId('search-bar-basic-text').props.children).toBe('(empty)');
    expect(getByTestId('search-bar-basic-clears').props.children).toBe('1');
  });

  it('cancels the search', () => {
    const { getByTestId } = renderScreen(SearchBarScreen, { design });

    fireEvent(getByTestId('search-bar-cancel-input'), 'focus');
    fireEvent.changeText(getByTestId('search-bar-cancel-input'), 'rock');
    expect(getByTestId('search-bar-cancel-text').props.children).toBe('rock');
    fireEvent.press(getByTestId('search-bar-cancel-cancel-button'));
    expect(getByTestId('search-bar-cancel-text').props.children).toBe('(empty)');
    expect(getByTestId('search-bar-cancel-cancels').props.children).toBe('1');
  });

  it('reads the text of the uncontrolled search bar and shows the loading spinner', () => {
    const { getByTestId, queryByTestId } = renderScreen(SearchBarScreen, { design });

    expect(getByTestId('search-bar-uncontrolled-input').props.value).toBe('hello');
    fireEvent.changeText(getByTestId('search-bar-uncontrolled-input'), 'hello world');
    expect(getByTestId('search-bar-uncontrolled-text').props.children).toBe('hello world');

    expect(queryByTestId('search-bar-loading-loading')).toBeNull();
    fireEvent.press(getByTestId('search-bar-loading-toggle'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('search-bar-loading-loading')).toBeTruthy();
    expect(getByTestId('search-bar-loading-value').props.children).toBe('on');
  });
});
