# ActivityIndicator

The `ActivityIndicator` component shows a circular loading spinner. Use it while content or an operation is loading and the duration is unknown. It wraps the React Native `ActivityIndicator` and adds theme color variants and the iOS design.

## Import

```tsx
import { ActivityIndicator } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { ActivityIndicator, Box } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Box sx={{ f: 1, d: 'flex', items: 'center', content: 'center' }}>
      <ActivityIndicator size="large" variant="primary" />
    </Box>
  );
};
```

## Props

`ActivityIndicator` accepts every React Native `ActivityIndicator` prop (including the `View` props), the most relevant ones are listed first.

| Property            | Type                                                                                               | Default                                   | Description                                                                                                                                             |
| ------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size?`             | `'small' \| 'large' \| number`                                                                     | `'small'`                                 | Size of the indicator. A number is only supported on Android with the Material design, and sets the width and height in the `ios` design.               |
| `animating?`        | `boolean`                                                                                          | `true`                                    | Whether the indicator animates. When `false` and `hidesWhenStopped` is `true` the indicator is hidden.                                                  |
| `hidesWhenStopped?` | `boolean`                                                                                          | `true`                                    | Whether the indicator is hidden when it is not animating.                                                                                               |
| `color?`            | `ColorValue`                                                                                       | color of the `variant`                    | Color of the indicator. It takes precedence over `variant`.                                                                                             |
| `variant?`          | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | `'gray'`                                  | Theme color variant used when `color` is not set.                                                                                                       |
| `switchMode?`       | `boolean`                                                                                          | `true`                                    | When `true` the variant color is read from the current theme colors, so it follows the light and dark mode. When `false` fixed library colors are used. |
| `design?`           | `'material' \| 'ios'`                                                                              | ThemeProvider `design`, then `'material'` | Visual design of the indicator, see [Design: Material vs iOS](#design-material-vs-ios).                                                                 |
| `testID?`           | `string`                                                                                           | -                                         | Test identifier of the indicator.                                                                                                                       |
| `style?`            | `StyleProp<ViewStyle>`                                                                             | -                                         | Custom styles of the indicator.                                                                                                                         |
| `ref?`              | `Ref<ActivityIndicator>`                                                                           | -                                         | Ref of the underlying React Native `ActivityIndicator`.                                                                                                 |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the component always wins.

In the `ios` design the indicator looks like the iOS `UIActivityIndicatorView`:

- **On iOS** the native spinner is already the 12-spoke iOS spinner, so the React Native `ActivityIndicator` is used.
- **On Android** (and any other platform) React Native draws the Material spinner, so the component draws the 12 spokes itself: the brightest spoke rotates clockwise once per second and the others fade out behind it. `small` is `20` points and `large` is `36`, a numeric `size` is used as width and height. `animating` and `hidesWhenStopped` are respected.
- The default color is the system gray (`#8E8E93`). A `color`, or a `variant` other than the default `gray`, is still honored.
- `switchMode` only affects a non-default `variant` in the `ios` design, the default gray is always the system gray.

On Android the `ref` is not forwarded to a React Native `ActivityIndicator` in the `ios` design, the spokes are a plain `View`.

## Examples

### Sizes and colors

```tsx
<>
  <ActivityIndicator size="small" />
  <ActivityIndicator size="large" variant="success" />
  <ActivityIndicator color="tomato" />
</>
```

### Controlled animation

```tsx
const [loading, setLoading] = useState(true);

<ActivityIndicator animating={loading} hidesWhenStopped />;
```

### iOS design

```tsx
<ActivityIndicator design="ios" size="large" />
```

### iOS design for the whole app

```tsx
<ThemeProvider design="ios">
  <ActivityIndicator />
</ThemeProvider>
```
