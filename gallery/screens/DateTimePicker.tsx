import React from 'react';
import { Keyboard } from 'react-native';
import {
  Button,
  DatePicker,
  DatePickerModal,
  TimePicker,
  formatDate,
  formatTime,
} from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const INITIAL_DATE = new Date(2024, 0, 15);
const INITIAL_TIME = new Date(2024, 0, 15, 10, 30);
const INITIAL_TIME_24 = new Date(2024, 0, 15, 14, 45);
const RANGE_START = new Date(2024, 0, 10);
const RANGE_END = new Date(2024, 0, 20);
const DATE_PATTERN = 'MMM D, YYYY';

const date = (value: Date) => formatDate(value, DATE_PATTERN);

const DateTimePickerScreen = () => {
  const [inline, setInline] = React.useState(INITIAL_DATE);
  const [changes, setChanges] = React.useState(0);
  const [limited, setLimited] = React.useState(INITIAL_DATE);
  const [monthMode, setMonthMode] = React.useState(INITIAL_DATE);
  const [yearMode, setYearMode] = React.useState(INITIAL_DATE);
  const [wheel, setWheel] = React.useState(INITIAL_DATE);
  const [disabled, setDisabled] = React.useState(INITIAL_DATE);
  const [modalDate, setModalDate] = React.useState(INITIAL_DATE);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [confirmations, setConfirmations] = React.useState(0);
  const [time, setTime] = React.useState(INITIAL_TIME);
  const [time24, setTime24] = React.useState(INITIAL_TIME_24);
  const [stepped, setStepped] = React.useState(INITIAL_TIME);
  const [timeChanges, setTimeChanges] = React.useState(0);

  const reset = () => {
    setInline(INITIAL_DATE);
    setChanges(0);
    setLimited(INITIAL_DATE);
    setMonthMode(INITIAL_DATE);
    setYearMode(INITIAL_DATE);
    setWheel(INITIAL_DATE);
    setModalDate(INITIAL_DATE);
    setModalOpen(false);
    setConfirmations(0);
    setTime(INITIAL_TIME);
    setTime24(INITIAL_TIME_24);
    setStepped(INITIAL_TIME);
    setTimeChanges(0);
  };

  return (
    <GalleryScreen id="date-time-picker" title="DatePicker / TimePicker">
      <Section title="Controls">
        <Button testID="date-time-picker-reset" label="Reset" variation="outlined" onPress={reset} />
        <Button
          testID="date-time-picker-dismiss"
          label="Dismiss keyboard"
          variation="outlined"
          onPress={() => Keyboard.dismiss()}
        />
      </Section>

      <Section title="DatePicker" description="Inline calendar starting on January 15, 2024. The title opens the year list.">
        <DatePicker
          testID="date-picker"
          value={inline}
          onChange={value => {
            setInline(value);
            setChanges(count => count + 1);
          }}
        />
        <Readout label="Date" value={date(inline)} testID="date-picker-value" />
        <Readout label="Changes" value={changes} testID="date-picker-changes" />
      </Section>

      <Section title="Minimum and maximum date" description="Only January 10 - 20, 2024 can be selected.">
        <DatePicker
          testID="date-picker-range"
          value={limited}
          minimumDate={RANGE_START}
          maximumDate={RANGE_END}
          onChange={setLimited}
        />
        <Readout label="Date" value={date(limited)} testID="date-picker-range-value" />
      </Section>

      <Section title="Month and year modes">
        <DatePicker testID="date-picker-month-mode" mode="month" value={monthMode} onChange={setMonthMode} />
        <Readout label="Month" value={date(monthMode)} testID="date-picker-month-mode-value" />
        <DatePicker testID="date-picker-year-mode" mode="year" value={yearMode} onChange={setYearMode} />
        <Readout label="Year" value={date(yearMode)} testID="date-picker-year-mode-value" />
      </Section>

      <Section
        title="Wheel display"
        description="display wheel renders three scrolling columns in the iOS design, the Material design keeps the calendar.">
        <DatePicker testID="date-picker-wheel" display="wheel" value={wheel} onChange={setWheel} />
        <Readout label="Date" value={date(wheel)} testID="date-picker-wheel-value" />
      </Section>

      <Section title="Disabled DatePicker">
        <DatePicker testID="date-picker-disabled" disabled value={disabled} onChange={setDisabled} />
        <Readout label="Date" value={date(disabled)} testID="date-picker-disabled-value" />
      </Section>

      <Section title="DatePickerModal" description="The date is applied when the confirm button is pressed.">
        <Button testID="date-picker-modal-open" label="Pick a date" onPress={() => setModalOpen(true)} />
        <Readout label="Date" value={date(modalDate)} testID="date-picker-modal-value" />
        <Readout label="Modal" value={modalOpen ? 'open' : 'closed'} testID="date-picker-modal-state" />
        <Readout label="Confirmed" value={confirmations} testID="date-picker-modal-confirmations" />
        <DatePickerModal
          testID="date-picker-modal"
          visible={modalOpen}
          value={modalDate}
          onClose={() => setModalOpen(false)}
          onConfirm={value => {
            setModalDate(value);
            setConfirmations(count => count + 1);
          }}
        />
      </Section>

      <Section
        title="TimePicker"
        description="12 hour clock starting at 10:30 AM. Material: hour / minute inputs and an AM / PM toggle, iOS: wheels.">
        <TimePicker
          testID="time-picker"
          value={time}
          onChange={value => {
            setTime(value);
            setTimeChanges(count => count + 1);
          }}
        />
        <Readout label="Time" value={formatTime(time)} testID="time-picker-value" />
        <Readout label="Changes" value={timeChanges} testID="time-picker-changes" />
      </Section>

      <Section title="24 hour clock and minute interval">
        <TimePicker testID="time-picker-24" is24Hour value={time24} onChange={setTime24} />
        <Readout label="Time" value={formatTime(time24, { is24Hour: true })} testID="time-picker-24-value" />
        <TimePicker testID="time-picker-stepped" minuteInterval={15} value={stepped} onChange={setStepped} />
        <Readout label="Time" value={formatTime(stepped)} testID="time-picker-stepped-value" />
      </Section>
    </GalleryScreen>
  );
};

export default DateTimePickerScreen;
