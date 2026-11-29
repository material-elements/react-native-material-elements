import { AccessibilityInfo } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import AutocompleteScreen from '../screens/Autocomplete';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
});
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe.each(designs)('Autocomplete gallery screen (%s design)', design => {
  it('filters the suggestions and selects one', () => {
    const { getByTestId, queryByTestId } = renderScreen(AutocompleteScreen, { design });

    fireEvent(getByTestId('autocomplete-basic-input'), 'focus');
    fireEvent.changeText(getByTestId('autocomplete-basic-input'), 'apr');
    expect(getByTestId('autocomplete-basic-option-0').props.accessibilityLabel).toBe('Apricot');
    expect(queryByTestId('autocomplete-basic-option-1')).toBeNull();

    fireEvent.press(getByTestId('autocomplete-basic-option-0'));
    expect(getByTestId('autocomplete-basic-selected').props.children).toBe('Apricot');
    expect(getByTestId('autocomplete-basic-selections').props.children).toBe('1');
    expect(getByTestId('autocomplete-basic-input').props.value).toBe('Apricot');
    expect(queryByTestId('autocomplete-basic-list')).toBeNull();
  });

  it('keeps the controlled value and text in sync', () => {
    const { getByTestId } = renderScreen(AutocompleteScreen, { design });

    fireEvent.changeText(getByTestId('autocomplete-controlled-input'), 'ch');
    expect(getByTestId('autocomplete-controlled-text').props.children).toBe('ch');
    fireEvent.press(getByTestId('autocomplete-controlled-option-0'));
    expect(getByTestId('autocomplete-controlled-value').props.children).toBe('Cherry');
    expect(getByTestId('autocomplete-controlled-text').props.children).toBe('Cherry');
  });

  it('selects object options by key', () => {
    const { getByTestId } = renderScreen(AutocompleteScreen, { design });

    fireEvent.changeText(getByTestId('autocomplete-objects-input'), 'indo');
    fireEvent.press(getByTestId('autocomplete-objects-option-0'));
    expect(getByTestId('autocomplete-objects-selected').props.children).toBe('ID');
  });

  it('reports the free text on submit', () => {
    const { getByTestId } = renderScreen(AutocompleteScreen, { design });

    fireEvent.changeText(getByTestId('autocomplete-free-solo-input'), 'Kiwi');
    fireEvent(getByTestId('autocomplete-free-solo-input'), 'submitEditing', { nativeEvent: { text: 'Kiwi' } });
    expect(getByTestId('autocomplete-free-solo-submitted').props.children).toBe('Kiwi');
  });

  it('shows the loading state and then the fetched options', () => {
    const { getByTestId } = renderScreen(AutocompleteScreen, { design });

    fireEvent.changeText(getByTestId('autocomplete-loading-input'), 'pea');
    expect(getByTestId('autocomplete-loading-state').props.children).toBe('true');
    expect(getByTestId('autocomplete-loading-loading')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(900);
    });
    expect(getByTestId('autocomplete-loading-state').props.children).toBe('false');
    expect(getByTestId('autocomplete-loading-option-0').props.accessibilityLabel).toBe('Peach');
  });

  it('shows the no options text', () => {
    const { getByTestId, getByText } = renderScreen(AutocompleteScreen, { design });

    fireEvent.changeText(getByTestId('autocomplete-empty-input'), 'zzz');
    expect(getByText('No fruit found')).toBeTruthy();
  });
});
