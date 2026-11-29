import { act, fireEvent } from '@testing-library/react-native';
import RadioScreen from '../screens/Radio';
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

describe.each(designs)('Radio gallery screen (%s design)', design => {
  it('selects one option of a group at a time', () => {
    const { getByTestId } = renderScreen(RadioScreen, { design });

    expect(getByTestId('radio-basic-value').props.children).toBe('none');
    fireEvent.press(getByTestId('radio-basic-banana'), press);
    expect(getByTestId('radio-basic-value').props.children).toBe('banana');
    fireEvent.press(getByTestId('radio-basic-cherry'), press);
    expect(getByTestId('radio-basic-value').props.children).toBe('cherry');
    expect(getByTestId('radio-changes').props.children).toBe('2');
  });

  it('selects an option with its label', () => {
    const { getByTestId } = renderScreen(RadioScreen, { design });

    fireEvent.press(getByTestId('radio-basic-apple-label'), press);
    expect(getByTestId('radio-basic-value').props.children).toBe('apple');
  });

  it('does not select the disabled option', () => {
    const { getByTestId } = renderScreen(RadioScreen, { design });

    fireEvent.press(getByTestId('radio-disabled-two'), press);
    fireEvent.press(getByTestId('radio-disabled-two-label'), press);
    expect(getByTestId('radio-disabled-value').props.children).toBe('one');
    fireEvent.press(getByTestId('radio-disabled-three'), press);
    expect(getByTestId('radio-disabled-value').props.children).toBe('three');
  });

  it('changes the size and the variant, then resets', () => {
    const { getByTestId } = renderScreen(RadioScreen, { design });

    fireEvent.press(getByTestId('radio-size-large'), press);
    expect(getByTestId('radio-size-value').props.children).toBe('large');
    fireEvent.press(getByTestId('radio-variant-error'), press);
    expect(getByTestId('radio-variant-value').props.children).toBe('error');
    fireEvent.press(getByTestId('radio-basic-apple'), press);
    fireEvent.press(getByTestId('radio-reset'), press);
    expect(getByTestId('radio-basic-value').props.children).toBe('none');
    expect(getByTestId('radio-changes').props.children).toBe('0');
  });
});
