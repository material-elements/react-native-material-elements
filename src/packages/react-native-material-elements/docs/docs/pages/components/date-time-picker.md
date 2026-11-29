# Date and Time Picker

`DatePicker`, `DatePickerModal` and `TimePicker` are written in pure JavaScript, they use **no native picker module** and no `Intl`, so they behave the same in Jest, Hermes, iOS and Android.

- `DatePicker` is an inline calendar (or iOS wheels) that picks a day, a month or a year.
- `DatePickerModal` shows a `DatePicker` in a modal with cancel and confirm buttons.
- `TimePicker` picks hours and minutes with a 12 or 24 hour clock.

A set of small pure helpers (`getMonthMatrix`, `isSameDay`, `clampDate`, ...) is exported too.

## Import

```tsx
import { DatePicker, DatePickerModal, TimePicker } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { DatePicker, TimePicker } from 'react-native-material-elements';

export const Example = () => {
  const [date, setDate] = useState(new Date());

  return (
    <>
      <DatePicker value={date} onChange={setDate} minimumDate={new Date()} />
      <TimePicker value={date} onChange={setDate} minuteInterval={5} />
    </>
  );
};
```

Both pickers are controlled when `value` is passed. Without it they keep their own state, starting from `defaultValue`. The `onChange` date keeps the time of the day (`DatePicker`) or the date (`TimePicker`) of the current value, so the two pickers can share one `Date`.

## Props

### DatePicker

| Property          | Type                              | Default                 | Description                                                                                                                                                                                                                                           |
| ----------------- | --------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value?`          | `Date \| null`                    | -                       | Selected date. When set the picker is controlled. An invalid `Date` or `null` means no selection.                                                                                                                                                     |
| `defaultValue?`   | `Date \| null`                    | -                       | Initial date of the uncontrolled picker.                                                                                                                                                                                                              |
| `onChange?`       | `(date: Date) => void`            | -                       | Called with the picked date. The time of the day of the current value is kept.                                                                                                                                                                        |
| `minimumDate?`    | `Date`                            | -                       | Earliest selectable day. Earlier days are disabled. If it is after `maximumDate` the two are swapped. Invalid dates are ignored.                                                                                                                      |
| `maximumDate?`    | `Date`                            | -                       | Latest selectable day. Later days are disabled.                                                                                                                                                                                                       |
| `mode?`           | `'date' \| 'month' \| 'year'`     | `'date'`                | What is picked. `date` a day (the header title opens a year list), `month` a month of a year, `year` a year. `month` and `year` keep the day, reduced to fit the month.                                                                               |
| `firstDayOfWeek?` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | `0`                     | First day of the week: `0` Sunday ... `6` Saturday.                                                                                                                                                                                                   |
| `monthNames?`     | `string[]`                        | English names           | 12 month names starting with January. The first 3 letters are used for short names.                                                                                                                                                                   |
| `dayNames?`       | `string[]`                        | English names           | 7 day names starting with Sunday. The first letter is used in the weekday row, the first 3 letters for short names.                                                                                                                                   |
| `display?`        | `'calendar' \| 'wheel'`           | `'calendar'`            | iOS design only: an inline calendar or three scrolling month, day and year columns. Ignored in Material design.                                                                                                                                       |
| `headerTitle?`    | `string`                          | `'Select date'`         | Material design only: label above the selected date in the header. Pass `''` to hide the header.                                                                                                                                                      |
| `disabled?`       | `boolean`                         | `false`                 | Disables every day and the navigation.                                                                                                                                                                                                                |
| `design?`         | `'material' \| 'ios'`             | `'material'`            | Visual language. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                                                                                                          |
| `style?`          | `StyleProp<ViewStyle>`            | -                       | Styles of the picker container.                                                                                                                                                                                                                       |
| `sx?`             | [Styles](/utils/base-styles)      | -                       | Additional styles of the container using the base styles.                                                                                                                                                                                             |
| `testID?`         | `string`                          | `'date-picker-test-id'` | `testID` of the picker. Days use `<testID>-day-YYYY-MM-DD`, the arrows `<testID>-prev` / `<testID>-next`, the title `<testID>-title`, months `<testID>-month-<0-11>`, years `<testID>-year-<year>`, wheels `<testID>-wheel-month` / `-day` / `-year`. |

The `ref` points to the container view.

### DatePickerModal

`DatePickerModal` accepts every `DatePicker` prop except `onChange`, `defaultValue` and `headerTitle`. The picked date is kept in a draft until the confirm button is pressed; the draft restarts from `value` every time the modal opens.

| Property        | Type                   | Default                           | Description                                                                                                   |
| --------------- | ---------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `visible?`      | `boolean`              | `false`                           | Whether the modal is shown.                                                                                   |
| `onClose?`      | `() => void`           | -                                 | Called when the modal is cancelled (backdrop, back button, cancel button) and after it was confirmed.         |
| `onConfirm?`    | `(date: Date) => void` | -                                 | Called with the picked date when the confirm button is pressed. The button is disabled without a date.        |
| `title?`        | `string`               | `'Select date'`                   | Heading of the modal. Material design only.                                                                   |
| `confirmLabel?` | `string`               | `'OK'` (Material), `'Done'` (iOS) | Label of the confirm button.                                                                                  |
| `cancelLabel?`  | `string`               | `'Cancel'`                        | Label of the cancel button.                                                                                   |
| `testID?`       | `string`               | `'date-picker-modal-test-id'`     | Prefix of the `testID`s: `-card`, `-backdrop`, `-cancel`, `-confirm`. The picker uses it as its own `testID`. |

### TimePicker

| Property          | Type                                                       | Default                 | Description                                                                                                                                |
| ----------------- | ---------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `value?`          | `Date \| null`                                             | -                       | Selected time (only hours and minutes are used). When set the picker is controlled. Invalid dates are ignored.                             |
| `defaultValue?`   | `Date \| null`                                             | current time            | Initial time of the uncontrolled picker.                                                                                                   |
| `onChange?`       | `(date: Date) => void`                                     | -                       | Called with a copy of the value with the picked hours and minutes. Seconds and milliseconds are reset.                                     |
| `is24Hour?`       | `boolean`                                                  | `false`                 | Use a 24 hour clock. Otherwise a 12 hour clock with AM/PM is used.                                                                         |
| `minuteInterval?` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 10 \| 12 \| 15 \| 20 \| 30` | `1`                     | Step of the minutes. Picked and shown minutes are snapped to it.                                                                           |
| `disabled?`       | `boolean`                                                  | `false`                 | Disables the picker.                                                                                                                       |
| `title?`          | `string`                                                   | `'Select time'`         | Material design only: heading above the inputs. Pass `''` to hide it.                                                                      |
| `hourLabel?`      | `string`                                                   | `'Hour'`                | Caption below the hour input (Material) and accessibility label of the hour wheel (iOS).                                                   |
| `minuteLabel?`    | `string`                                                   | `'Minute'`              | Caption below the minute input (Material) and accessibility label of the minute wheel (iOS).                                               |
| `amLabel?`        | `string`                                                   | `'AM'`                  | Label of the morning period.                                                                                                               |
| `pmLabel?`        | `string`                                                   | `'PM'`                  | Label of the afternoon period.                                                                                                             |
| `design?`         | `'material' \| 'ios'`                                      | `'material'`            | Visual language. Takes precedence over the `ThemeProvider` `design`.                                                                       |
| `style?`          | `StyleProp<ViewStyle>`                                     | -                       | Styles of the picker container.                                                                                                            |
| `sx?`             | [Styles](/utils/base-styles)                               | -                       | Additional styles of the container using the base styles.                                                                                  |
| `testID?`         | `string`                                                   | `'time-picker-test-id'` | `testID` of the picker. Material: `<testID>-hour-input`, `-minute-input`, `-am`, `-pm`. iOS: wheels `<testID>-hour`, `-minute`, `-period`. |

The `ref` points to the container view.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Component         | Material                                                                                                                                                                                                                  | iOS                                                                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `DatePicker`      | M3 date picker: a header with `headerTitle` and the selected date (`Thu, Feb 15`), a month row with a year dropdown and arrows, a weekday row and a calendar with a theme primary selection circle and an outlined today. | A compact inline calendar without a header: month title and `‹` `›` arrows, a system blue selection circle and a blue today. `display="wheel"` renders month, day and year wheels instead. |
| `DatePickerModal` | A `28` radius card with a title, the picker and right-aligned `Cancel` / `OK` text buttons.                                                                                                                               | A `14` radius card with the picker and full-width hairline separated `Cancel` / `Done` buttons, on the iOS dim backdrop.                                                                   |
| `TimePicker`      | Dial-less M3 picker: large hour and minute inputs (numeric keyboard) with captions and a vertical AM/PM toggle in a `12` hour clock.                                                                                      | Scrolling wheel columns (`snapToInterval`) for hours, minutes and AM/PM with a rounded selection band. Hours and minutes loop around.                                                      |

Disabled days are dimmed to `0.38` (Material) or `0.4` (iOS) opacity. Colors come from the active theme (any `themeVersion`, light and dark mode) or the iOS system colors.

## Helpers

Pure functions exported next to the components. `month` is always zero based (`0` is January).

| Helper                                                                       | Description                                                                                                                                         |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getMonthMatrix(year, month, firstDayOfWeek?)`                               | Weeks of a month: arrays of 7 `Date \| null`, days of the previous and next month are `null`. 4 to 6 weeks.                                         |
| `getDaysInMonth(year, month)` / `isLeapYear(year)`                           | Days of a month (leap years included), months outside of 0-11 roll over into the neighbor year.                                                     |
| `isSameDay(a, b)` / `isSameMonth(a, b)`                                      | Compare by day or month, `false` for `null`, `undefined` or invalid dates.                                                                          |
| `isValidDate(value)`                                                         | Type guard for a valid `Date`.                                                                                                                      |
| `addMonths(date, amount)`                                                    | Adds months keeping the day, reduced when the target month is shorter (Jan 31 + 1 = Feb 29).                                                        |
| `normalizeDateRange(min, max)`                                               | Drops invalid dates and swaps the bounds when `min` is after `max`.                                                                                 |
| `isDateDisabled(date, min?, max?)`                                           | Whether a day is outside of the range (compared by day, the time is ignored).                                                                       |
| `clampDate(date, min?, max?)`                                                | Moves a date into the range, returns the same date when it is inside.                                                                               |
| `getWeekdayNames(firstDayOfWeek?, dayNames?)`                                | The 7 day names rotated to start on `firstDayOfWeek`.                                                                                               |
| `formatDate(date, pattern?, { monthNames?, dayNames? })`                     | Intl-free formatting. Tokens: `YYYY`, `MMMM`, `MMM`, `MM`, `M`, `dddd`, `ddd`, `DD`, `D`. Default pattern `'MMM D, YYYY'`. Invalid dates give `''`. |
| `formatTime(date, { is24Hour?, amLabel?, pmLabel? })`                        | `9:05 PM` or `21:05`.                                                                                                                               |
| `to12Hour(hour24)` / `to24Hour(hour12, period)`                              | Clock conversion: `to12Hour(0)` is `{ hour: 12, period: 'AM' }`, `to24Hour(12, 'PM')` is `12`.                                                      |
| `getMinuteOptions(interval?)` / `snapMinute(minute, interval?)`              | Minutes of an interval (`15` gives `[0, 15, 30, 45]`) and snapping to the nearest one without reaching 60.                                          |
| `addMinutesToTime(hour, minute, delta)`                                      | Adds minutes wrapping around midnight (`23:59` + 1 = `0:00`).                                                                                       |
| `stepHour(hour24, delta, is24Hour)` / `stepMinute(minute, delta, interval?)` | Steps one unit with wrap-around. In a 12 hour clock the period is kept.                                                                             |
| `DEFAULT_MONTH_NAMES` / `DEFAULT_DAY_NAMES`                                  | The English names used by default.                                                                                                                  |

## Examples

### Date picker modal

```tsx
const [visible, setVisible] = useState(false);
const [date, setDate] = useState<Date>();

<>
  <Button title={date ? formatDate(date) : 'Pick a date'} onPress={() => setVisible(true)} />
  <DatePickerModal
    visible={visible}
    value={date}
    minimumDate={new Date()}
    onConfirm={setDate}
    onClose={() => setVisible(false)}
  />
</>;
```

### Localized calendar starting on Monday

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  firstDayOfWeek={1}
  monthNames={[
    'Enero',
    'Febrero',
    'Marzo',
    'Abril',
    'Mayo',
    'Junio',
    'Julio',
    'Agosto',
    'Septiembre',
    'Octubre',
    'Noviembre',
    'Diciembre',
  ]}
  dayNames={['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']}
  headerTitle="Elige una fecha"
/>
```

### Month and year pickers

```tsx
<DatePicker mode="month" value={date} onChange={setDate} />
<DatePicker mode="year" value={date} onChange={setDate} minimumDate={new Date(2000, 0, 1)} maximumDate={new Date()} />
```

### iOS wheels

```tsx
<DatePicker design="ios" display="wheel" value={date} onChange={setDate} />
<TimePicker design="ios" is24Hour minuteInterval={15} value={date} onChange={setDate} />
```

## Notes

- Dates are compared by day. `minimumDate` and `maximumDate` are inclusive and the time of the day is ignored.
- When `minimumDate` is after `maximumDate` the bounds are swapped, invalid `Date` objects are ignored.
- Picking a month or a year keeps the day of the current value, reduced to fit the month (Jan 31 → Feb 29 in 2024, Feb 28 in 2023), and moves the result into the allowed range.
- The Material `TimePicker` commits a typed value when the input loses focus. Hours are clamped to `1-12` (`0-23` with `is24Hour`) and minutes to `0-59`, then snapped to `minuteInterval`. The inputs and wheels expose `increment` / `decrement` accessibility actions that wrap around (`23` → `0`).
- The wheels are plain `ScrollView`s that snap to every row and report the row when the scrolling stops; tapping a row selects it.
