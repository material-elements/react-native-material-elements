import { act, fireEvent } from '@testing-library/react-native';
import StepProgressScreen from '../screens/StepProgress';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('StepProgress gallery screen (%s design)', design => {
  it('moves the active step with the buttons', () => {
    const { getByTestId } = renderScreen(StepProgressScreen, { design });

    expect(getByTestId('step-progress-basic-step-0').props.accessibilityLabel).toBe('Account, step 1 of 4, current');
    fireEvent.press(getByTestId('step-progress-next'), press);
    fireEvent.press(getByTestId('step-progress-next'), press);
    expect(getByTestId('step-progress-active').props.children).toBe('2');
    expect(getByTestId('step-progress-basic-step-0').props.accessibilityLabel).toBe('Account, step 1 of 4, completed');
    expect(getByTestId('step-progress-basic-step-2').props.accessibilityLabel).toBe('Review, step 3 of 4, current');
    expect(getByTestId('step-progress-basic-step-3').props.accessibilityLabel).toBe('Done, step 4 of 4, pending');
    fireEvent.press(getByTestId('step-progress-back'), press);
    expect(getByTestId('step-progress-active').props.children).toBe('1');
  });

  it('jumps to a pressed step', () => {
    const { getByTestId } = renderScreen(StepProgressScreen, { design });

    fireEvent.press(getByTestId('step-progress-basic-step-3'));
    expect(getByTestId('step-progress-active').props.children).toBe('3');
    expect(getByTestId('step-progress-pressed').props.children).toBe('Done');
    fireEvent.press(getByTestId('step-progress-vertical-step-3'));
    expect(getByTestId('step-progress-vertical-active').props.children).toBe('3');
  });

  it('shows the completed and the error states', () => {
    const { getByTestId } = renderScreen(StepProgressScreen, { design });

    expect(getByTestId('step-progress-completed-step-3').props.accessibilityLabel).toBe('Done, step 4 of 4, completed');
    expect(getByTestId('step-progress-error-step-1').props.accessibilityLabel).toBe('Payment, Card declined, step 2 of 3, error');
  });

  it('ignores the disabled step and resets', () => {
    const { getByTestId } = renderScreen(StepProgressScreen, { design });

    fireEvent.press(getByTestId('step-progress-disabled-step-1'));
    expect(getByTestId('step-progress-disabled-pressed').props.children).toBe('none');
    fireEvent.press(getByTestId('step-progress-disabled-step-2'));
    expect(getByTestId('step-progress-disabled-pressed').props.children).toBe('Finish');
    fireEvent.press(getByTestId('step-progress-next'), press);
    fireEvent.press(getByTestId('step-progress-reset'), press);
    expect(getByTestId('step-progress-active').props.children).toBe('0');
  });
});
