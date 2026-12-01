import { useState } from 'react';
import { TimePickerProps } from './DateTimePicker.types';
import { isValidDate, setTime, snapMinute, stepHour, stepMinute, to12Hour, to24Hour } from './utils';

export type TimeField = 'hour' | 'minute';

type StateProps = Pick<TimePickerProps, 'value' | 'defaultValue' | 'onChange'> &
  Required<Pick<TimePickerProps, 'is24Hour' | 'minuteInterval'>>;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const getStepDelta = (actionName: string) => {
  if (actionName === 'increment') {
    return 1;
  }
  return actionName === 'decrement' ? -1 : 0;
};

/** Owns the time value, the text drafts of the inputs and the commit / step handlers of the `TimePicker`. */
export const useTimePickerState = ({ value, defaultValue, onChange, is24Hour, minuteInterval }: StateProps) => {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState<Date>(() => (isValidDate(defaultValue) ? defaultValue : new Date()));
  const [drafts, setDrafts] = useState<Partial<Record<TimeField, string>>>({});
  const [focused, setFocused] = useState<TimeField | null>(null);

  const date = isControlled && isValidDate(value) ? value : innerValue;
  const hour24 = date.getHours();
  const { hour: hour12, period } = to12Hour(hour24);
  const minute = snapMinute(date.getMinutes(), minuteInterval);

  const commit = (nextHour: number, nextMinute: number) => {
    const next = setTime(date, nextHour, snapMinute(nextMinute, minuteInterval));
    if (!isControlled) {
      setInnerValue(next);
    }
    onChange?.(next);
  };

  const setDraft = (field: TimeField, text: string | undefined) => setDrafts(prev => ({ ...prev, [field]: text }));

  const commitHour = (parsed: number) => {
    if (is24Hour) {
      commit(clamp(parsed, 0, 23), minute);
    } else {
      commit(to24Hour(clamp(parsed, 1, 12), period), minute);
    }
  };

  const commitField = (field: TimeField) => {
    const parsed = parseInt(drafts[field] ?? '', 10);
    setDraft(field, undefined);
    setFocused(null);
    if (Number.isNaN(parsed)) {
      return;
    }
    if (field === 'minute') {
      commit(hour24, clamp(parsed, 0, 59));
    } else {
      commitHour(parsed);
    }
  };

  const adjust = (field: TimeField, actionName: string) => {
    const delta = getStepDelta(actionName);
    if (!delta) {
      return;
    }
    if (field === 'hour') {
      commit(stepHour(hour24, delta, is24Hour), minute);
    } else {
      commit(hour24, stepMinute(minute, delta, minuteInterval));
    }
  };

  const setPeriod = (next: 'AM' | 'PM') => {
    if (next !== period) {
      commit(to24Hour(hour12, next), minute);
    }
  };

  return { hour24, hour12, minute, period, drafts, focused, setFocused, setDraft, commit, commitField, adjust, setPeriod };
};

export type TimePickerState = ReturnType<typeof useTimePickerState>;
