# ProgressBar

The `ProgressBar` component shows the progress of an operation as a horizontal bar, either with a known value (`0` to `1`) or as an indeterminate animation. Use it for tasks with a measurable length such as uploads, or with `indeterminate` when the length is unknown.

## Import

```tsx
import { ProgressBar } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { ProgressBar } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return <ProgressBar progress={0.4} />;
};
```

## Props

`ProgressBar` accepts every `View` prop and the flat style props (for example `marginTop`, `width`) which are applied to the bar track.

| Property           | Type                                                                                               | Default                                   | Description                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `progress?`        | `number`                                                                                           | `0`                                       | Current progress, a number between `0` and `1` (`0.5` is 50%). Ignored when `indeterminate` is `true`. |
| `indeterminate?`   | `boolean`                                                                                          | `false`                                   | Animates the bar to show ongoing activity without a defined progress value.                            |
| `variant?`         | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | `'secondary'`                             | Theme color of the bar fill and the border.                                                            |
| `height?`          | `DimensionValue`                                                                                   | `9` (`4` in the `ios` design)             | Height of the bar track.                                                                               |
| `borderRadius?`    | `number`                                                                                           | `3` (`2` in the `ios` design)             | Corner radius of the track.                                                                            |
| `backgroundColor?` | `ColorValue`                                                                                       | color of the `variant`                    | Color of the filled indicator.                                                                         |
| `borderColor?`     | `ColorValue`                                                                                       | color of the `variant`                    | Color of the track border.                                                                             |
| `borderWidth?`     | `number`                                                                                           | `0.6`                                     | Width of the track border. Only applied when `removeBorder` is `false`.                                |
| `removeBorder?`    | `boolean`                                                                                          | `false`                                   | Removes the border of the track.                                                                       |
| `design?`          | `'material' \| 'ios'`                                                                              | ThemeProvider `design`, then `'material'` | Visual design of the bar, see [Design: Material vs iOS](#design-material-vs-ios).                      |
| `style?`           | `StyleProp<ViewStyle>`                                                                             | -                                         | Custom styles for the track, applied after the default styles.                                         |
| `testID?`          | `string`                                                                                           | -                                         | Test identifier of the root view. The fill indicator uses `` `${testID}-progress-indicator` ``.        |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the component always wins.

In the `ios` design the bar looks like a `UIProgressView`:

- A thin `4` high track with fully rounded ends (`borderRadius` `2`) and the system gray track color (`#E5E5EA` in light mode, `#2C2C2E` in dark mode).
- The fill is the system blue (`#007AFF` in light mode, `#0A84FF` in dark mode). Set `variant` to use a theme color instead, or `backgroundColor` for a custom one.
- There is no border. A border is only drawn when you pass a `borderColor` (with `borderWidth`); `removeBorder` has no effect.
- Explicit `height`, `borderRadius`, `style` and flat style props are still applied on top of the iOS defaults. The `progress` and `indeterminate` animations are the same in both designs.

## Examples

### Variants and sizes

```tsx
<>
  <ProgressBar progress={0.3} variant="primary" />
  <ProgressBar progress={0.6} variant="success" height={12} borderRadius={6} />
  <ProgressBar progress={0.9} variant="error" removeBorder />
</>
```

### Controlled progress

```tsx
const [progress, setProgress] = useState(0);

useEffect(() => {
  const id = setInterval(() => setProgress(value => (value >= 1 ? 0 : value + 0.1)), 500);
  return () => clearInterval(id);
}, []);

<ProgressBar progress={progress} />;
```

### Indeterminate

```tsx
<ProgressBar indeterminate variant="info" />
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <ProgressBar progress={0.5} marginTop={16} />
  <ProgressBar design="material" progress={0.5} marginTop={16} />
</ThemeProvider>
```
