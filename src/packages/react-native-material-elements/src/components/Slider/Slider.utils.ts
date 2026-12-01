import { SliderValue } from './Slider.types';

export const DEFAULT_MIN = 0;
export const DEFAULT_MAX = 100;
export const DEFAULT_STEP = 1;
export const MAX_MARKS = 50;

export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const isFiniteNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);

export const resolveBounds = (min?: number, max?: number) => {
  const lower = isFiniteNumber(min) ? min : DEFAULT_MIN;
  const upper = isFiniteNumber(max) ? max : DEFAULT_MAX;
  return lower <= upper ? { min: lower, max: upper } : { min: upper, max: lower };
};

export const resolveStep = (step?: number) => (isFiniteNumber(step) && step >= 0 ? step : DEFAULT_STEP);

const decimals = (value: number) => {
  const [, fraction = ''] = String(value).split('.');
  return fraction.length;
};

export const snapValue = (value: number, min: number, max: number, step: number) => {
  if (!isFiniteNumber(value)) {
    return min;
  }
  const clamped = clamp(value, min, max);
  if (step === 0) {
    return clamped;
  }
  const precision = Math.max(decimals(step), decimals(min));
  const snapped = Number((min + Math.round((clamped - min) / step) * step).toFixed(precision));
  return clamp(snapped, min, max);
};

export const normalizeValue = (value: SliderValue | undefined, min: number, max: number, step: number): number[] => {
  const values = Array.isArray(value) && value.length > 0 ? value.slice(0, 2) : [Array.isArray(value) ? min : value ?? min];
  const snapped = values.map(item => snapValue(item, min, max, step));
  return snapped.length === 2 ? snapped.sort((a, b) => a - b) : snapped;
};

export const toSliderValue = (values: number[]): SliderValue => (values.length === 2 ? [values[0], values[1]] : values[0]);

export const getRatio = (value: number, min: number, max: number) => (max === min ? 0 : (value - min) / (max - min));

export const getMarks = (min: number, max: number, step: number) => {
  if (step === 0 || max === min) {
    return [];
  }
  const count = Math.floor((max - min) / step);
  if (count > MAX_MARKS) {
    return [];
  }
  return Array.from({ length: count + 1 }, (_, index) => snapValue(min + index * step, min, max, step));
};

export const isSameValue = (a: number[], b: number[]) => a.length === b.length && a.every((item, index) => item === b[index]);

export const pickThumbIndex = (current: number[], target: number, max: number) => {
  if (current.length === 1) {
    return 0;
  }
  const startDistance = Math.abs(target - current[0]);
  const endDistance = Math.abs(target - current[1]);
  if (startDistance !== endDistance) {
    return startDistance < endDistance ? 0 : 1;
  }
  if (target !== current[0]) {
    return target < current[0] ? 0 : 1;
  }
  return current[0] >= max ? 0 : 1;
};

export const constrainThumbValue = (next: number, base: number[], thumb: number) => {
  if (base.length !== 2) {
    return next;
  }
  return thumb === 0 ? Math.min(next, base[1]) : Math.max(next, base[0]);
};

export const formatSliderValue = (item: number, formatValue?: (value: number) => string) =>
  formatValue ? formatValue(item) : String(item);

export const getAccessibilityStepSize = (step: number, min: number, max: number) => step || (max - min) / 10;

export const ACCESSIBILITY_ACTION_DIRECTION: Record<string, number | undefined> = { increment: 1, decrement: -1 };
