import { act, cleanup, fireEvent } from '@testing-library/react-native';
import DialogScreen from '../screens/Dialog';
import { designs, renderScreen } from './renderScreen';

const press = (element: Parameters<typeof fireEvent.press>[0]) => {
  fireEvent.press(element, { nativeEvent: { locationX: 0, locationY: 0 } });
  act(() => {
    jest.advanceTimersByTime(100);
  });
};

describe.each(designs)('Dialog gallery screen (%s design)', design => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('opens the dialog and reports the pressed action', () => {
    const { getByTestId, queryByTestId } = renderScreen(DialogScreen, { design });

    expect(getByTestId('dialog-open-state').props.children).toBe('none');
    expect(queryByTestId('dialog-basic-agree')).toBeNull();

    press(getByTestId('dialog-open-basic'));
    expect(getByTestId('dialog-open-state').props.children).toBe('basic');
    expect(getByTestId('dialog-basic-title')).toBeTruthy();

    press(getByTestId('dialog-basic-agree'));
    expect(getByTestId('dialog-open-state').props.children).toBe('none');
    expect(getByTestId('dialog-last-action').props.children).toBe('basic-agree');
    expect(queryByTestId('dialog-basic-agree')).toBeNull();
  });

  it('closes the dialog with a backdrop press', () => {
    const { getByTestId } = renderScreen(DialogScreen, { design });

    press(getByTestId('dialog-open-actions'));
    press(getByTestId('dialog-actions-archive'));
    expect(getByTestId('dialog-last-action').props.children).toBe('actions-archive');

    press(getByTestId('dialog-open-full'));
    fireEvent.press(getByTestId('dialog-full-backdrop'));
    expect(getByTestId('dialog-last-action').props.children).toBe('backdrop');
    expect(getByTestId('dialog-dismissed').props.children).toBe('1');
  });

  it('keeps the locked dialog open on a backdrop press', () => {
    const { getByTestId, queryByTestId } = renderScreen(DialogScreen, { design });

    press(getByTestId('dialog-open-locked'));
    fireEvent.press(getByTestId('dialog-locked-backdrop'));
    expect(getByTestId('dialog-open-state').props.children).toBe('locked');

    press(getByTestId('dialog-locked-ok'));
    expect(queryByTestId('dialog-locked-ok')).toBeNull();
    expect(getByTestId('dialog-last-action').props.children).toBe('locked-ok');
  });
});
