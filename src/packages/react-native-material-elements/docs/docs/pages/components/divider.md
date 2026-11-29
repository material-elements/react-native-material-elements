# Divider

The `Divider` component draws a thin line that separates sections of content. It can be rendered with or without a child (for example a label or a chip) placed between two lines.

## Import

```tsx
import { Divider } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Divider, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <>
      <Text>Above</Text>
      <Divider />
      <Text>Below</Text>
    </>
  );
};
```

## Props

`Divider` renders a `View`, so it accepts every React Native `View` prop, flat style props such as `marginVertical` and a `ref` to the root `View`.

| Property          | Type                                                                                               | Default                                   | Description                                                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`         | `'fullWidth' \| 'middle' \| 'startSpacing' \| 'endSpacing'`                                        | `'fullWidth'`                             | Layout of the divider. `middle` adds spacing on both sides, `startSpacing` at the start and `endSpacing` at the end.                                 |
| `orientation`     | `'horizontal' \| 'vertical'`                                                                       | `'horizontal'`                            | Orientation of the divider.                                                                                                                          |
| `textAlign`       | `'left' \| 'center' \| 'right'`                                                                    | `'center'`                                | Position of the child between the two lines.                                                                                                         |
| `borderColor`     | `ColorValue`                                                                                       | `undefined`                               | Color of the lines. Takes precedence over `color`. Falls back to the `dividerProps` theme config.                                                    |
| `color`           | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | `undefined`                               | Theme color variant of the lines.                                                                                                                    |
| `gap`             | `number`                                                                                           | `undefined`                               | Adds a space of `10` between the lines and the child when set (a divider with a child always has it). Falls back to the `dividerProps` theme config. |
| `variantSpacing`  | `number`                                                                                           | theme `spacing.lg`                        | Spacing used by the `middle`, `startSpacing` and `endSpacing` variants. Falls back to the `dividerProps` theme config.                               |
| `startLineStyles` | `StyleProp<ViewStyle>`                                                                             | `undefined`                               | Styles of the line before the child.                                                                                                                 |
| `endLineStyles`   | `StyleProp<ViewStyle>`                                                                             | `undefined`                               | Styles of the line after the child.                                                                                                                  |
| `startLineTestId` | `string`                                                                                           | `undefined`                               | `testID` of the start line.                                                                                                                          |
| `endLineTestId`   | `string`                                                                                           | `undefined`                               | `testID` of the end line.                                                                                                                            |
| `style`           | `StyleProp<ViewStyle>`                                                                             | `undefined`                               | Styles of the root container.                                                                                                                        |
| `design`          | `'material' \| 'ios'`                                                                              | ThemeProvider `design`, else `'material'` | Visual language of the divider. See [Design: Material vs iOS](#design-material-vs-ios).                                                              |
| `children`        | `ReactNode`                                                                                        | `undefined`                               | Element rendered between the two lines.                                                                                                              |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design the divider is a hairline separator:

- Each line is drawn with a single hairline (`StyleSheet.hairlineWidth`) instead of the `0.5` border of the material design: a top border for a horizontal divider, a start border for a vertical one.
- The line color is the iOS separator color (adapts to light and dark mode) instead of the gray of the material design.
- A color that you set explicitly still wins: `borderColor` (or the `borderColor` of the `dividerProps` theme config), then the `color` variant, then the iOS separator color.
- `variant`, `orientation`, `textAlign`, `gap`, `variantSpacing`, the line styles and your own `style` work exactly as in the material design, so `variant="middle"` or `variant="startSpacing"` gives an inset separator like in a `UITableView`.

## Theming

Use the `dividerProps` key of the ThemeProvider `components` prop. It accepts `style`, `startLineStyles`, `endLineStyles`, `borderColor`, `gap`, `variantSpacing` and `colors` (the color variants).

```tsx
<ThemeProvider components={{ dividerProps: { borderColor: '#bdbdbd', variantSpacing: 20 } }}>
  <App />
</ThemeProvider>
```

## Examples

### Divider with a label

```tsx
<Divider textAlign="left">
  <Text>OR</Text>
</Divider>
```

### Inset and colored dividers

```tsx
<Divider variant="startSpacing" variantSpacing={16} />
<Divider color="primary" />
<Divider borderColor="#e53935" startLineStyles={{ borderWidth: 1 }} />
```

### Divider between list rows

```tsx
<List>
  <ListItem>
    <ListItemText primary="First" />
  </ListItem>
  <Divider variant="middle" />
  <ListItem>
    <ListItemText primary="Second" />
  </ListItem>
</List>
```

### iOS separator

```tsx
<Divider design="ios" variant="startSpacing" variantSpacing={16} />
```

### iOS design for the whole app

```tsx
import { Divider, Text, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Text>Section</Text>
    <Divider />
    <Divider design="material" />
  </ThemeProvider>
);
```
