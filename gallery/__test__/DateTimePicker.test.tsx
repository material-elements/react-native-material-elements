import { act, fireEvent } from '@testing-library/react-native';
import DateTimePickerScreen from '../screens/DateTimePicker';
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

describe.each(designs)('DateTimePicker gallery screen (%s design)', design => {
  it('starts on the fixed dates and times', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    expect(getByTestId('date-picker-value').props.children).toBe('Jan 15, 2024');
    expect(getByTestId('time-picker-value').props.children).toBe('10:30 AM');
    expect(getByTestId('time-picker-24-value').props.children).toBe('14:45');
  });

  it('picks a day, navigates to another month and to another year', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId('date-picker-day-2024-01-20'));
    expect(getByTestId('date-picker-value').props.children).toBe('Jan 20, 2024');
    fireEvent.press(getByTestId('date-picker-next'));
    fireEvent.press(getByTestId('date-picker-day-2024-02-10'));
    expect(getByTestId('date-picker-value').props.children).toBe('Feb 10, 2024');
    fireEvent.press(getByTestId('date-picker-title'));
    fireEvent.press(getByTestId('date-picker-year-2026'));
    fireEvent.press(getByTestId('date-picker-day-2026-02-12'));
    expect(getByTestId('date-picker-value').props.children).toBe('Feb 12, 2026');
    expect(getByTestId('date-picker-changes').props.children).toBe('3');
  });

  it('only allows the days between the minimum and the maximum date', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId('date-picker-range-day-2024-01-05'));
    expect(getByTestId('date-picker-range-value').props.children).toBe('Jan 15, 2024');
    fireEvent.press(getByTestId('date-picker-range-day-2024-01-18'));
    expect(getByTestId('date-picker-range-value').props.children).toBe('Jan 18, 2024');
  });

  it('picks a month and a year', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId('date-picker-month-mode-month-5'));
    expect(getByTestId('date-picker-month-mode-value').props.children).toBe('Jun 15, 2024');
    fireEvent.press(getByTestId('date-picker-year-mode-year-2025'));
    expect(getByTestId('date-picker-year-mode-value').props.children).toBe('Jan 15, 2025');
  });

  it('picks a date with the wheel display', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId(design === 'ios' ? 'date-picker-wheel-wheel-day-item-15' : 'date-picker-wheel-day-2024-01-16'));
    expect(getByTestId('date-picker-wheel-value').props.children).toBe('Jan 16, 2024');
  });

  it('ignores the disabled picker', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId('date-picker-disabled-day-2024-01-20'));
    expect(getByTestId('date-picker-disabled-value').props.children).toBe('Jan 15, 2024');
  });

  it('applies the date of the modal only when it is confirmed', () => {
    const { getByTestId, queryByTestId } = renderScreen(DateTimePickerScreen, { design });

    expect(queryByTestId('date-picker-modal-card')).toBeNull();
    fireEvent.press(getByTestId('date-picker-modal-open'), press);
    expect(getByTestId('date-picker-modal-state').props.children).toBe('open');
    fireEvent.press(getByTestId('date-picker-modal-day-2024-01-25'));
    fireEvent.press(getByTestId('date-picker-modal-cancel'));
    expect(getByTestId('date-picker-modal-value').props.children).toBe('Jan 15, 2024');
    expect(getByTestId('date-picker-modal-state').props.children).toBe('closed');

    fireEvent.press(getByTestId('date-picker-modal-open'), press);
    fireEvent.press(getByTestId('date-picker-modal-day-2024-01-20'));
    fireEvent.press(getByTestId('date-picker-modal-confirm'));
    expect(getByTestId('date-picker-modal-value').props.children).toBe('Jan 20, 2024');
    expect(getByTestId('date-picker-modal-state').props.children).toBe('closed');
    expect(getByTestId('date-picker-modal-confirmations').props.children).toBe('1');
  });

  it('switches the period of the time and resets', () => {
    const { getByTestId } = renderScreen(DateTimePickerScreen, { design });

    fireEvent.press(getByTestId(design === 'ios' ? 'time-picker-period-item-1' : 'time-picker-pm'));
    expect(getByTestId('time-picker-value').props.children).toBe('10:30 PM');
    expect(getByTestId('time-picker-changes').props.children).toBe('1');
    fireEvent.press(getByTestId('date-time-picker-reset'), press);
    expect(getByTestId('time-picker-value').props.children).toBe('10:30 AM');
    expect(getByTestId('time-picker-changes').props.children).toBe('0');
  });
});
