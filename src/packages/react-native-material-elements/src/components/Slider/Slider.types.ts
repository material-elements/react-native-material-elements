import { ColorValue, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';

/** A single value, or a `[start, end]` tuple when the slider has two thumbs. */
export type SliderValue = number | [number, number];

export interface SliderProps extends Omit<ViewProps, 'children' | 'style'> {
  /**
   * Controlled value. Pass a number for a single thumb or a `[start, end]` tuple for a range slider.
   */
  value?: SliderValue;
  /**
   * Initial value of the uncontrolled slider. A tuple renders a range slider.
   */
  defaultValue?: SliderValue;
  /**
   * Lowest selectable value.
   */
  min?: number;
  /**
   * Highest selectable value.
   */
  max?: number;
  /**
   * Granularity of the value. `0` allows any value. Invalid steps fall back to `1`.
   */
  step?: number;
  /**
   * Called every time the value changes while the user drags or taps the slider.
   */
  onChange?: (value: SliderValue) => void;
  /**
   * Called when the user lifts the finger, with the last value.
   */
  onChangeEnd?: (value: SliderValue) => void;
  /**
   * Disables the interaction and dims the slider.
   */
  disabled?: boolean;
  /**
   * Keeps the value label visible. Material design always shows it while dragging.
   */
  showValue?: boolean;
  /**
   * Draws a tick mark on every step. Ignored when the step is `0` or produces more than 50 marks.
   */
  marks?: boolean;
  /**
   * Formats the text of the value label and of the `accessibilityValue`.
   */
  formatValue?: (value: number) => string;
  /**
   * Color of the filled part of the track. Defaults to the theme primary color (iOS design: system blue).
   */
  color?: ColorValue;
  /**
   * Color of the unfilled part of the track.
   */
  trackColor?: ColorValue;
  /**
   * Color of the thumb. Defaults to the filled track color (iOS design: white).
   */
  thumbColor?: ColorValue;
  /**
   * Styles of the slider container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the slider container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Visual language of the slider. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
