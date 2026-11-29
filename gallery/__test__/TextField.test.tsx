import { act, fireEvent } from '@testing-library/react-native';
import TextFieldScreen from '../screens/TextField';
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

describe.each(designs)('TextField gallery screen (%s design)', design => {
  it('shows the typed text live', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    expect(getByTestId('text-field-basic-value').props.children).toBe('(empty)');
    fireEvent.changeText(getByTestId('text-field-basic'), 'Hello');
    expect(getByTestId('text-field-basic-value').props.children).toBe('Hello');
    expect(getByTestId('text-field-basic-length').props.children).toBe('5');
    fireEvent.changeText(getByTestId('text-field-filled'), 'World');
    expect(getByTestId('text-field-filled-value').props.children).toBe('World');
  });

  it('flags an invalid e-mail address as an error', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    expect(getByTestId('text-field-email-error').props.children).toBe('false');
    fireEvent.changeText(getByTestId('text-field-email'), 'jane');
    expect(getByTestId('text-field-email-error').props.children).toBe('true');
    expect(getByTestId('text-field-email-helper').props.children).toBe('Enter a valid e-mail address');
    fireEvent.changeText(getByTestId('text-field-email'), 'jane@example.com');
    expect(getByTestId('text-field-email-error').props.children).toBe('false');
  });

  it('clears the text with the clear button', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    expect(getByTestId('text-field-clear-value').props.children).toBe('Clear me');
    fireEvent.press(getByTestId('text-field-clear-button'));
    expect(getByTestId('text-field-clear-value').props.children).toBe('(empty)');
  });

  it('toggles the secure entry and counts the typed characters', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    expect(getByTestId('text-field-secure').props.secureTextEntry).toBe(true);
    fireEvent.changeText(getByTestId('text-field-secure'), 'secret');
    expect(getByTestId('text-field-secure-length').props.children).toBe('6');
    fireEvent.press(getByTestId('text-field-secure-toggle'));
    expect(getByTestId('text-field-secure-state').props.children).toBe('visible');
    expect(getByTestId('text-field-secure').props.secureTextEntry).toBe(false);
  });

  it('does not allow editing the disabled field and counts multiline rows', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    expect(getByTestId('text-field-disabled').props.editable).toBe(false);
    fireEvent.changeText(getByTestId('text-field-multiline'), 'one\ntwo\nthree');
    expect(getByTestId('text-field-multiline-lines').props.children).toBe('3');
  });

  it('shows the text of the IconInput and the OTP code', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    fireEvent.changeText(getByTestId('text-field-icon'), 'Jane');
    expect(getByTestId('text-field-icon-value').props.children).toBe('Jane');
    ['1', '2', '3', '4'].forEach((digit, index) => fireEvent.changeText(getByTestId(`text-field-otp-${index}`), digit));
    expect(getByTestId('text-field-otp-value').props.children).toBe('1234');
  });

  it('resets every value', () => {
    const { getByTestId } = renderScreen(TextFieldScreen, { design });

    fireEvent.changeText(getByTestId('text-field-basic'), 'Hello');
    fireEvent.press(getByTestId('text-field-reset'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('text-field-basic-value').props.children).toBe('(empty)');
    expect(getByTestId('text-field-clear-value').props.children).toBe('Clear me');
  });
});
