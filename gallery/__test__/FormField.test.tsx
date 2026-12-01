import { act, fireEvent } from '@testing-library/react-native';
import FormFieldScreen from '../screens/FormField';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('FormField gallery screen (%s design)', design => {
  it('shows the helper text until the e-mail is invalid, then the error', () => {
    const { getByTestId, getByText, queryByTestId } = renderScreen(FormFieldScreen, { design });

    expect(getByText('We never share your e-mail')).toBeTruthy();
    expect(getByTestId('form-field-email-has-error').props.children).toBe('false');

    fireEvent.changeText(getByTestId('form-field-email-input'), 'nope');
    expect(getByText('Enter a valid e-mail address')).toBeTruthy();
    expect(queryByTestId('form-field-email-helper')).toBeNull();
    expect(getByTestId('form-field-email-has-error').props.children).toBe('true');

    fireEvent.changeText(getByTestId('form-field-email-input'), 'dee@example.com');
    expect(queryByTestId('form-field-email-error')).toBeNull();
  });

  it('renders the horizontal, disabled and error flag variations', () => {
    const { getByTestId } = renderScreen(FormFieldScreen, { design });

    expect(getByTestId('form-field-notifications').props.children).toBe('true');
    expect(getByTestId('form-field-disabled-content').props.pointerEvents).toBe('none');
    expect(getByTestId('form-field-flag-helper')).toBeTruthy();
  });
});
