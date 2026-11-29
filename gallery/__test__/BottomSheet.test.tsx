import { act, cleanup, fireEvent } from '@testing-library/react-native';
import BottomSheetScreen from '../screens/BottomSheet';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(500);
  });
};

describe.each(designs)('BottomSheet gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens the sheet and closes it with its button and with the backdrop', () => {
    const { getByTestId, queryByTestId } = renderScreen(BottomSheetScreen, { design });

    expect(queryByTestId('bottom-sheet-basic-apply')).toBeNull();
    press(getByTestId('bottom-sheet-open-basic'));
    expect(getByTestId('bottom-sheet-open-state').props.children).toBe('basic');
    expect(getByTestId('bottom-sheet-basic-title').props.children).toBe('Filters');

    press(getByTestId('bottom-sheet-basic-apply'));
    expect(getByTestId('bottom-sheet-open-state').props.children).toBe('none');
    expect(getByTestId('bottom-sheet-closed').props.children).toBe('1');
    expect(queryByTestId('bottom-sheet-basic-apply')).toBeNull();

    press(getByTestId('bottom-sheet-open-basic'));
    press(getByTestId('bottom-sheet-basic-backdrop'));
    expect(getByTestId('bottom-sheet-open-state').props.children).toBe('none');
    expect(getByTestId('bottom-sheet-closed').props.children).toBe('2');
  });

  it('opens the snap sheet at the second snap point', () => {
    const { getByTestId } = renderScreen(BottomSheetScreen, { design });

    press(getByTestId('bottom-sheet-open-snap'));
    expect(getByTestId('bottom-sheet-snap-index').props.children).toBe('1');
    expect(getByTestId('bottom-sheet-snap-handle')).toBeTruthy();
  });

  it('only closes the modal sheet with its button', () => {
    const { getByTestId, queryByTestId } = renderScreen(BottomSheetScreen, { design });

    press(getByTestId('bottom-sheet-open-modal'));
    press(getByTestId('bottom-sheet-modal-backdrop'));
    expect(getByTestId('bottom-sheet-open-state').props.children).toBe('modal');
    expect(queryByTestId('bottom-sheet-modal-handle')).toBeNull();

    press(getByTestId('bottom-sheet-modal-accept'));
    expect(getByTestId('bottom-sheet-accepted').props.children).toBe('1');
    expect(getByTestId('bottom-sheet-open-state').props.children).toBe('none');
  });
});
