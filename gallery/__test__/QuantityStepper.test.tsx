import { act, fireEvent } from '@testing-library/react-native';
import QuantityStepperScreen from '../screens/QuantityStepper';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('QuantityStepper gallery screen (%s design)', design => {
  it('increments and decrements the value', () => {
    const { getByTestId } = renderScreen(QuantityStepperScreen, { design });

    expect(getByTestId('quantity-stepper-basic-value').props.children).toBe('1');
    fireEvent.press(getByTestId('quantity-stepper-basic-inc'));
    fireEvent.press(getByTestId('quantity-stepper-basic-inc'));
    fireEvent.press(getByTestId('quantity-stepper-basic-dec'));
    expect(getByTestId('quantity-stepper-basic-value').props.children).toBe('2');
    expect(getByTestId('quantity-stepper-basic-changes').props.children).toBe('3');
  });

  it('stops at the limits', () => {
    const { getByTestId } = renderScreen(QuantityStepperScreen, { design });

    fireEvent.press(getByTestId('quantity-stepper-limits-inc'));
    fireEvent.press(getByTestId('quantity-stepper-limits-inc'));
    expect(getByTestId('quantity-stepper-limits-value').props.children).toBe('5');
    expect(getByTestId('quantity-stepper-limits-changes').props.children).toBe('1');
  });

  it('can go below zero without limits and ignores disabled buttons', () => {
    const { getByTestId } = renderScreen(QuantityStepperScreen, { design });

    fireEvent.press(getByTestId('quantity-stepper-infinite-dec'));
    expect(getByTestId('quantity-stepper-infinite-value').props.children).toBe('-1');

    fireEvent.press(getByTestId('quantity-stepper-disabled-inc-inc'));
    expect(getByTestId('quantity-stepper-disabled-inc-value').props.children).toBe('1');
    fireEvent.press(getByTestId('quantity-stepper-disabled-dec-dec'));
    expect(getByTestId('quantity-stepper-disabled-dec-value').props.children).toBe('1');
  });
});
