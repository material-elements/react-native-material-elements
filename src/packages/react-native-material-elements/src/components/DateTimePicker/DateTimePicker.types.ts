import { StyleProp, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { DayOfWeek } from './utils';

export type DatePickerMode = 'date' | 'month' | 'year';

export type DatePickerDisplay = 'calendar' | 'wheel';

export interface DatePickerProps {
  /** Selected date. When set the picker is controlled, update it in `onChange`. An invalid `Date` is treated as no selection. */
  value?: Date | null;

  /** Initial date of the uncontrolled picker. */
  defaultValue?: Date | null;

  /** Called with the picked date. The time of the day of the current value is kept. */
  onChange?: (date: Date) => void;

  /** Earliest selectable day. Earlier days are disabled. Swapped with `maximumDate` when it is after it. */
  minimumDate?: Date;

  /** Latest selectable day. Later days are disabled. */
  maximumDate?: Date;

  /**
   * What is picked: `date` a day (the header switches to a year list), `month` a month of a year or `year` a year.
   * `month` and `year` keep the day of the current value (reduced to fit the month).
   */
  mode?: DatePickerMode;

  /** First day of the week: `0` Sunday ... `6` Saturday. */
  firstDayOfWeek?: DayOfWeek;

  /** 12 month names starting with January. Defaults to the English names. The 3 first letters are used for short names. */
  monthNames?: string[];

  /** 7 day names starting with Sunday. Defaults to the English names. The first letter is used in the weekday row. */
  dayNames?: string[];

  /** iOS design only: `calendar` is an inline calendar, `wheel` three scrolling month, day and year columns. */
  display?: DatePickerDisplay;

  /** Material design only: label of the header (above the selected date). Pass an empty string to hide the header. */
  headerTitle?: string;

  /** Disables every day and the navigation. */
  disabled?: boolean;

  /**
   * Visual design of the picker. `ios` renders a compact calendar with a blue selection circle (or wheels),
   * `material` an M3 date picker with a header. Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;

  /** Styles of the picker container. */
  style?: StyleProp<ViewStyle>;

  /** Additional styles of the picker container using the base styles. */
  sx?: BaseStyles;

  /** `testID` of the picker. Days use `<testID>-day-YYYY-MM-DD`. */
  testID?: string;
}

export interface DatePickerModalProps extends Omit<DatePickerProps, 'onChange' | 'defaultValue' | 'headerTitle'> {
  /** Whether the modal is shown. */
  visible?: boolean;

  /** Called when the modal is cancelled (backdrop, back button or the cancel button) and after it was confirmed. */
  onClose?: () => void;

  /** Called with the picked date when the confirm button is pressed. */
  onConfirm?: (date: Date) => void;

  /** Heading of the modal. Material design only. */
  title?: string;

  /** Label of the confirm button. Defaults to `OK` in Material design and `Done` in iOS design. */
  confirmLabel?: string;

  /** Label of the cancel button. */
  cancelLabel?: string;
}

export type TimePickerMinuteInterval = 1 | 2 | 3 | 4 | 5 | 6 | 10 | 12 | 15 | 20 | 30;

export interface TimePickerProps {
  /** Selected time (only hours and minutes are used). When set the picker is controlled. An invalid `Date` is ignored. */
  value?: Date | null;

  /** Initial time of the uncontrolled picker. Defaults to the current time. */
  defaultValue?: Date | null;

  /** Called with a copy of the value (or of today) with the picked hours and minutes, seconds are reset. */
  onChange?: (date: Date) => void;

  /** Use a 24 hour clock. Otherwise a 12 hour clock with AM/PM is used. */
  is24Hour?: boolean;

  /** Step of the minutes: any divisor of 60 (for example `5` or `15`). Picked minutes are snapped to it. */
  minuteInterval?: TimePickerMinuteInterval;

  /** Disables the picker. */
  disabled?: boolean;

  /** Material design only: heading above the inputs. Pass an empty string to hide it. */
  title?: string;

  /** Material design only: caption below the hour input. */
  hourLabel?: string;

  /** Material design only: caption below the minute input. */
  minuteLabel?: string;

  /** Label of the morning period. */
  amLabel?: string;

  /** Label of the afternoon period. */
  pmLabel?: string;

  /**
   * Visual design of the picker. `ios` renders scrolling wheel columns, `material` an M3 picker with
   * hour and minute inputs and an AM/PM toggle. Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;

  /** Styles of the picker container. */
  style?: StyleProp<ViewStyle>;

  /** Additional styles of the picker container using the base styles. */
  sx?: BaseStyles;

  /** `testID` of the picker. */
  testID?: string;
}
