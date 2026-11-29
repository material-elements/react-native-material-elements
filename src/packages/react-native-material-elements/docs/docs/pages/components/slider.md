# Slider

The `Slider` component lets people pick a number, or a range of two numbers, by dragging a thumb along a track. Use it for settings such as volume, brightness or a price filter where an approximate value is acceptable and the result is visible right away. It is built with `PanResponder`, so it needs no native module.

## Import

```tsx
import { Slider } from 'react-native-material-elements';
```

## Usage

Pass a number for a single thumb. The slider is uncontrolled with `defaultValue`, or controlled with `value` and `onChange`.

```tsx
import React, { useState } from 'react';
import { Slider } from 'react-native-material-elements';

export const Example = () => {
  const [volume, setVolume] = useState(40);

  return <Slider value={volume} onChange={value => setVolume(value as number)} min={0} max={100} step={5} />;
};
```

Pass a `[start, end]` tuple as `value` or `defaultValue` to get a range slider with two thumbs. `onChange` and `onChangeEnd` then receive a tuple as well.

```tsx
<Slider defaultValue={[20, 80]} onChangeEnd={value => console.log(value)} />
```

## Props

`Slider` renders a `View`, so it accepts the `View` props (such as `onLayout` and `accessibilityLabel`) except `children` and `style`. The `ref` points to the root `View`.

| Property        | Type                                          | Default              | Description                                                                                                                                |
| --------------- | --------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `value?`        | `number \| [number, number]`                  | -                    | Controlled value. A tuple renders a range slider.                                                                                          |
| `defaultValue?` | `number \| [number, number]`                  | `min`                | Initial value of the uncontrolled slider. A tuple renders a range slider.                                                                  |
| `min?`          | `number`                                      | `0`                  | Lowest selectable value. Invalid numbers fall back to `0`.                                                                                 |
| `max?`          | `number`                                      | `100`                | Highest selectable value. Invalid numbers fall back to `100`. When `min` is greater than `max` the two are swapped.                        |
| `step?`         | `number`                                      | `1`                  | Granularity of the value. `0` allows any value, negative or invalid steps fall back to `1`.                                                |
| `onChange?`     | `(value: number \| [number, number]) => void` | -                    | Called every time the value changes while the user taps or drags. It is only called when the value actually changes.                       |
| `onChangeEnd?`  | `(value: number \| [number, number]) => void` | -                    | Called when the finger is lifted, with the last value. Also called after an `increment` or `decrement` accessibility action.               |
| `disabled?`     | `boolean`                                     | `false`              | Disables the interaction and dims the slider (`0.38` opacity, iOS design: `0.4`).                                                          |
| `showValue?`    | `boolean`                                     | `false`              | Keeps the value label above the thumb visible. In the Material design the label is always shown while dragging.                            |
| `marks?`        | `boolean`                                     | `false`              | Draws a tick on every step. Ignored when `step` is `0`, when `min` equals `max` or when there would be more than 50 ticks.                 |
| `formatValue?`  | `(value: number) => string`                   | `String(value)`      | Formats the text of the value label and of the `accessibilityValue`, for example `v => v + '%'`.                                           |
| `color?`        | `ColorValue`                                  | theme `primary[500]` | Color of the filled track (iOS design: system blue). The Material value bubble uses it too.                                                |
| `trackColor?`   | `ColorValue`                                  | theme `gray[300]`    | Color of the unfilled track (iOS design: the iOS fill color).                                                                              |
| `thumbColor?`   | `ColorValue`                                  | `color`              | Color of the thumb (iOS design: white).                                                                                                    |
| `style?`        | `StyleProp<ViewStyle>`                        | -                    | Styles of the slider container. The container stretches to the width of its parent.                                                        |
| `sx?`           | [Styles](/utils/base-styles)                  | -                    | Additional styles of the container using the base styles.                                                                                  |
| `testID?`       | `string`                                      | `'slider'`           | Test id of the root. The parts use `${testID}-track`, `-fill`, `-thumb-{index}`, `-label-{index}` and `-mark-{index}`.                     |
| `design?`       | `'material' \| 'ios'`                         | `'material'`         | Visual language of the slider. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

- **Material** - a `6` px track with the theme primary color filled up to a `20` px circular thumb of the same color. While dragging (or with `showValue`) a rounded value bubble appears above the thumb. A disabled slider is dimmed to `0.38` opacity.
- **iOS** - a thin `4` px rounded track filled with system blue, and a white `28` pt thumb with a soft iOS shadow instead of an elevation. No bubble is shown while dragging; with `showValue` the value is rendered as plain secondary text above the thumb. A disabled slider is dimmed to `0.4` opacity.

`color`, `trackColor`, `thumbColor`, `style` and `sx` are applied on top of both designs. Colors come from the active theme, so the theme versions (`v1` to `v5`) and dark mode are supported.

## Examples

### Volume with a formatted label

```tsx
const [volume, setVolume] = useState(30);

<Slider
  value={volume}
  onChange={value => setVolume(value as number)}
  onChangeEnd={value => saveVolume(value as number)}
  formatValue={value => `${value}%`}
  accessibilityLabel="Volume"
  showValue
/>;
```

### Price range with marks

```tsx
const [range, setRange] = useState<[number, number]>([200, 800]);

<Slider
  value={range}
  onChange={value => setRange(value as [number, number])}
  min={0}
  max={1000}
  step={100}
  marks
  formatValue={value => `$${value}`}
  showValue
/>;
```

### iOS brightness slider

```tsx
<Slider design="ios" defaultValue={70} thumbColor="#FFFFFF" color="#FF9500" />
```

## Notes

- The thumb jumps to the touched position and then follows the finger. In a range slider the thumb closest to the touch is moved and the two thumbs can never cross.
- The slider takes the responder while dragging and does not let a parent `ScrollView` steal it.
- Accessibility: a single slider has the `adjustable` role with an `accessibilityValue` and `increment` / `decrement` actions that move by one `step` (a tenth of the range when `step` is `0`). In a range slider each thumb is its own adjustable element labeled `Minimum value` and `Maximum value`.
- The visual layer ignores pointer events, so touches are always measured relative to the slider container.
- Values outside `min` and `max`, `NaN` and values that are not on a step are clamped and rounded before they are rendered.
