import { act, cleanup, fireEvent } from '@testing-library/react-native';
import ActionSheetScreen from '../screens/ActionSheet';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(500);
  });
};

describe.each(designs)('ActionSheet gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens the sheet, presses an option and closes it', () => {
    const { getByTestId, queryByTestId } = renderScreen(ActionSheetScreen, { design });

    expect(queryByTestId('action-sheet-basic-option-0')).toBeNull();
    press(getByTestId('action-sheet-open-basic'));
    expect(getByTestId('action-sheet-open-state').props.children).toBe('basic');

    press(getByTestId('action-sheet-basic-option-2'));
    expect(getByTestId('action-sheet-last-action').props.children).toBe('Delete');
    expect(getByTestId('action-sheet-open-state').props.children).toBe('none');
    expect(getByTestId('action-sheet-closed').props.children).toBe('1');
    expect(queryByTestId('action-sheet-basic-option-0')).toBeNull();
  });

  it('ignores a disabled option and closes with the backdrop', () => {
    const { getByTestId } = renderScreen(ActionSheetScreen, { design });

    press(getByTestId('action-sheet-open-basic'));
    press(getByTestId('action-sheet-basic-option-1'));
    expect(getByTestId('action-sheet-last-action').props.children).toBe('none');
    expect(getByTestId('action-sheet-open-state').props.children).toBe('basic');

    press(getByTestId('action-sheet-basic-backdrop'));
    expect(getByTestId('action-sheet-open-state').props.children).toBe('none');
    expect(getByTestId('action-sheet-last-action').props.children).toBe('none');
  });

  it('keeps the sheet open after an option press and closes it with the cancel action', () => {
    const { getByTestId } = renderScreen(ActionSheetScreen, { design });

    press(getByTestId('action-sheet-open-sticky'));
    press(getByTestId('action-sheet-sticky-option-0'));
    expect(getByTestId('action-sheet-favorite').props.children).toBe('true');
    expect(getByTestId('action-sheet-open-state').props.children).toBe('sticky');

    press(getByTestId('action-sheet-sticky-cancel'));
    expect(getByTestId('action-sheet-open-state').props.children).toBe('none');
  });

  it('does not close on a backdrop press when it is disabled', () => {
    const { getByTestId } = renderScreen(ActionSheetScreen, { design });

    press(getByTestId('action-sheet-open-locked'));
    press(getByTestId('action-sheet-locked-backdrop'));
    expect(getByTestId('action-sheet-open-state').props.children).toBe('locked');

    press(getByTestId('action-sheet-locked-cancel'));
    expect(getByTestId('action-sheet-open-state').props.children).toBe('none');
  });
});
