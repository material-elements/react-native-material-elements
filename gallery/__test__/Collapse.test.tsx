import { act, fireEvent } from '@testing-library/react-native';
import CollapseScreen from '../screens/Collapse';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };

const finishAnimations = () => {
  act(() => {
    jest.advanceTimersByTime(2000);
  });
};

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Collapse gallery screen (%s design)', design => {
  it('opens and closes the basic collapse and reports the end of the animation', () => {
    const { getByTestId } = renderScreen(CollapseScreen, { design });

    expect(getByTestId('collapse-basic-state').props.children).toBe('closed');
    expect(getByTestId('collapse-basic-end').props.children).toBe('none');
    fireEvent.press(getByTestId('collapse-toggle'), press);
    expect(getByTestId('collapse-basic-state').props.children).toBe('open');
    expect(getByTestId('collapse-basic').props.accessibilityState).toEqual({ expanded: true });
    finishAnimations();
    expect(getByTestId('collapse-basic-end').props.children).toBe('opened');
    fireEvent.press(getByTestId('collapse-toggle'), press);
    finishAnimations();
    expect(getByTestId('collapse-basic-end').props.children).toBe('closed');
    expect(getByTestId('collapse-basic', { hidden: true }).props.accessibilityState).toEqual({ expanded: false });
  });

  it('unmounts the children of the collapse once it is closed', () => {
    const { getByTestId, queryByTestId } = renderScreen(CollapseScreen, { design });

    expect(queryByTestId('collapse-unmount-text')).toBeNull();
    fireEvent.press(getByTestId('collapse-unmount-toggle'), press);
    expect(queryByTestId('collapse-unmount-text')).not.toBeNull();
    fireEvent.press(getByTestId('collapse-unmount-toggle'), press);
    finishAnimations();
    expect(queryByTestId('collapse-unmount-text')).toBeNull();
  });

  it('toggles the collapsed height, the slow and the independent sections', () => {
    const { getByTestId } = renderScreen(CollapseScreen, { design });

    fireEvent.press(getByTestId('collapse-peek-toggle'), press);
    expect(getByTestId('collapse-peek-state').props.children).toBe('open');
    fireEvent.press(getByTestId('collapse-slow-toggle'), press);
    expect(getByTestId('collapse-slow-state').props.children).toBe('open');
    expect(getByTestId('collapse-sections-open').props.children).toBe('1');
    fireEvent.press(getByTestId('collapse-section-1-toggle'), press);
    fireEvent.press(getByTestId('collapse-section-0-toggle'), press);
    expect(getByTestId('collapse-sections-open').props.children).toBe('1');
    expect(getByTestId('collapse-section-1').props.accessibilityState).toEqual({ expanded: true });
  });

  it('resets the collapses', () => {
    const { getByTestId } = renderScreen(CollapseScreen, { design });

    fireEvent.press(getByTestId('collapse-toggle'), press);
    fireEvent.press(getByTestId('collapse-reset'), press);
    expect(getByTestId('collapse-basic-state').props.children).toBe('closed');
    expect(getByTestId('collapse-basic-end').props.children).toBe('none');
  });
});
