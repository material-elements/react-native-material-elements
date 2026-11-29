import { act, fireEvent } from '@testing-library/react-native';
import CheckBoxScreen from '../screens/CheckBox';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('CheckBox gallery screen (%s design)', design => {
  it('toggles the basic checkbox with the box and with the label', () => {
    const { getByTestId } = renderScreen(CheckBoxScreen, { design });

    expect(getByTestId('check-box-basic-value').props.children).toBe('unchecked');
    fireEvent.press(getByTestId('check-box-basic'));
    expect(getByTestId('check-box-basic-value').props.children).toBe('checked');
    fireEvent.press(getByTestId('check-box-basic-label'));
    expect(getByTestId('check-box-basic-value').props.children).toBe('unchecked');
    expect(getByTestId('check-box-changes').props.children).toBe('2');
  });

  it('keeps the group in sync with the select all checkbox', () => {
    const { getByTestId } = renderScreen(CheckBoxScreen, { design });

    expect(getByTestId('check-box-group-selected').props.children).toBe('Apples');
    fireEvent.press(getByTestId('check-box-group-all'));
    expect(getByTestId('check-box-group-selected').props.children).toBe('Apples,Bananas,Cherries');
    expect(getByTestId('check-box-group-all-value').props.children).toBe('true');
    fireEvent.press(getByTestId('check-box-group-1'));
    expect(getByTestId('check-box-group-all-value').props.children).toBe('false');
    expect(getByTestId('check-box-group-selected').props.children).toBe('Apples,Cherries');
    fireEvent.press(getByTestId('check-box-group-all'));
    expect(getByTestId('check-box-group-selected').props.children).toBe('Apples,Bananas,Cherries');
  });

  it('ignores presses on disabled checkboxes', () => {
    const { getByTestId } = renderScreen(CheckBoxScreen, { design });

    fireEvent.press(getByTestId('check-box-disabled-checked'));
    fireEvent.press(getByTestId('check-box-disabled-unchecked'));
    expect(getByTestId('check-box-disabled-presses').props.children).toBe('0');
  });

  it('toggles a variant and resets', () => {
    const { getByTestId } = renderScreen(CheckBoxScreen, { design });

    fireEvent.press(getByTestId('check-box-variant-primary'));
    expect(getByTestId('check-box-variant-primary-value').props.children).toBe('unchecked');
    fireEvent.press(getByTestId('check-box-basic'));
    fireEvent.press(getByTestId('check-box-reset'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('check-box-basic-value').props.children).toBe('unchecked');
    expect(getByTestId('check-box-changes').props.children).toBe('0');
  });
});
