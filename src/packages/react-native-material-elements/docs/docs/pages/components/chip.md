# Chip

The `Chip` component represents a small block of information or an action in a compact form, such as a tag, a filter or a selection. Use it for short labels that can optionally be pressed, toggled (`isActive`) or decorated with icons.

## Import

```tsx
import { Chip } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Chip } from 'react-native-material-elements';

export const Example = () => <Chip label="Chip" onPress={() => console.log('pressed')} />;
```

## Props

`Chip` is built on [`BaseButton`](/components/button#basebutton), so it accepts every `TouchableWithoutFeedback` prop (`onPress`, `onLongPress`, `testID`, …) except `sx`, `disableRipple`, `rippleProps` and `rippleEdge` (the chip never shows a ripple). The ref points to the chip's container `View`.

| Property                     | Type                                       | Default   | Description                                                                                              |
| ---------------------------- | ------------------------------------------ | --------- | -------------------------------------------------------------------------------------------------------- |
| `label`                      | `string`                                   | -         | The text displayed inside the chip.                                                                      |
| `labelStyles`                | `StyleProp<TextStyle>`                     | -         | Styles for the label.                                                                                    |
| `variant`                    | `'filled' \| 'outlined'`                   | `filled`  | `filled` draws a solid background, `outlined` draws a border.                                            |
| `color`                      | `VariantTypes`                             | `primary` | Color of the chip: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`. |
| `disabled`                   | `boolean`                                  | -         | Disables the chip and reduces its opacity.                                                               |
| `isActive`                   | `boolean`                                  | `false`   | Marks the chip as active (selected).                                                                     |
| `activeBackgroundColor`      | `ColorValue`                               | -         | Background (or border) color used while the chip is active.                                              |
| `activeLabelColor`           | `ColorValue`                               | -         | Label color used while the chip is active.                                                               |
| `backgroundColor`            | `ColorValue`                               | -         | Background (or border) color of the chip.                                                                |
| `labelColor`                 | `ColorValue`                               | -         | Color of the label.                                                                                      |
| `syncBorderAndLabelColor`    | `boolean`                                  | `false`   | Uses a dark shade of `color` for the label so that border and label colors match (Material only).        |
| `square`                     | `boolean`                                  | -         | Uses a smaller corner radius instead of the default one.                                                 |
| `overrideRootSquareConfig`   | `boolean`                                  | -         | Declared in the types, currently it has no effect.                                                       |
| `startIcon`                  | `ReactNode \| (theme: Theme) => ReactNode` | -         | Icon rendered before the label.                                                                          |
| `endIcon`                    | `ReactNode \| (theme: Theme) => ReactNode` | -         | Icon rendered after the label.                                                                           |
| `startIconProps`             | `Omit<TouchableOpacityProps, 'children'>`  | -         | Props of the touchable that wraps the start icon (for example `onPress`).                                |
| `endIconProps`               | `Omit<TouchableOpacityProps, 'children'>`  | -         | Props of the touchable that wraps the end icon (for example `onPress`).                                  |
| `chipWrapperContainerStyles` | `StyleProp<ViewStyle>`                     | -         | Styles for the row that contains the icons and the label.                                                |
| `children`                   | `ReactNode`                                | -         | Custom content rendered instead of the label and the icons.                                              |
| `style`                      | `StyleProp<ViewStyle>`                     | -         | Styles for the chip surface.                                                                             |
| `buttonContainerStyle`       | `StyleProp<ViewStyle>`                     | -         | Styles for the container that wraps the chip.                                                            |
| `disableScaleAnimation`      | `boolean`                                  | `false`   | Disables the scale animation on press (Material only).                                                   |
| `scaleAnimationValue`        | `number`                                   | `0.98`    | Scale the chip animates to on press (Material only).                                                     |
| `scaleAnimationDuration`     | `number`                                   | `200`     | Duration of the scale animation in milliseconds (Material only).                                         |
| `fullWidth`                  | `boolean`                                  | `false`   | Takes the full width of the parent.                                                                      |
| `componentWrapperProps`      | `ViewProps`                                | -         | Props passed to the animated view that wraps the chip content.                                           |
| `design`                     | `'material' \| 'ios'`                      | -         | Visual design of the chip. Defaults to the `design` of the `ThemeProvider`, then `'material'`.           |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed the chip uses the `design` of the nearest `ThemeProvider`, and falls back to `'material'`. A `design` prop on the chip always wins over the `ThemeProvider` one.

In the iOS design the chip is rendered as an iOS style capsule token on every platform:

- **Shape and spacing.** Fully rounded (capsule) corners, 6 pt vertical and 12 pt horizontal padding. `square` gives an 8 pt radius instead.
- **Colors.** `color` maps to the iOS system colors (`primary` and `secondary` → systemBlue, `success` → systemGreen, `error` → systemRed, `warning` → systemOrange, `info` → systemTeal, `gray` → systemGray, `lightGray` → systemGray5), and they follow light and dark mode. A `filled` chip is a _tinted_ capsule: the tint color at 15% opacity with a tint colored label. An `outlined` chip has a transparent background and a 1 pt tint border with a tint label.
- **Active state.** When `isActive` is `true` the chip is filled with the solid tint (or `activeBackgroundColor`) and the label turns white (or `activeLabelColor`).
- **Typography.** The label uses the system font, 15 pt, medium weight.
- **Press feedback.** No scale animation, the chip fades to 30% opacity while pressed. A disabled chip is shown at 40% opacity.
- **Overrides.** `backgroundColor`, `labelColor`, `labelStyles`, `style` and the `chipProps` theme config are applied on top of the iOS defaults. `syncBorderAndLabelColor`, the `colors` entry of the theme config and the scale animation props are ignored.

## Theming

`Chip` reads the `chipProps` key of the `ThemeProvider` `components` config: `style`, `square`, `labelColor`, `chipWrapperContainerStyles`, `colors` (per variant color overrides, Material only) and the `filled` / `outlined` entries, each with their own `style` and `chipWrapperContainerStyles`.

```tsx
<ThemeProvider components={{ chipProps: { square: true, outlined: { style: { borderWidth: 2 } } } }}>
  <Chip label="Themed" variant="outlined" />
</ThemeProvider>
```

## Examples

### Variants and colors

```tsx
import React from 'react';
import { Box, Chip } from 'react-native-material-elements';

export const Variants = () => (
  <Box sx={{ gap: 10 }}>
    <Chip label="Filled" />
    <Chip label="Outlined" variant="outlined" />
    <Chip label="Success" color="success" />
    <Chip label="Error" color="error" variant="outlined" />
    <Chip label="Disabled" disabled />
  </Box>
);
```

### Selectable filter chips

```tsx
import React, { useState } from 'react';
import { Box, Chip } from 'react-native-material-elements';

const FILTERS = ['All', 'Unread', 'Starred'];

export const Filters = () => {
  const [active, setActive] = useState('All');

  return (
    <Box sx={{ fDirection: 'row', gap: 8 }}>
      {FILTERS.map(filter => (
        <Chip key={filter} label={filter} isActive={active === filter} onPress={() => setActive(filter)} />
      ))}
    </Box>
  );
};
```

### Icons

```tsx
import React from 'react';
import { Chip, Text } from 'react-native-material-elements';

export const WithIcons = () => (
  <Chip
    label="Dismissible"
    variant="outlined"
    startIcon={<Text>#</Text>}
    endIcon={<Text>✕</Text>}
    endIconProps={{ onPress: () => console.log('removed') }}
  />
);
```

### iOS design

```tsx
import React from 'react';
import { Chip, ThemeProvider } from 'react-native-material-elements';

export const IOSChips = () => (
  <ThemeProvider design="ios">
    <Chip label="Tinted" />
    <Chip label="Outlined" variant="outlined" color="success" />
    <Chip label="Selected" isActive />
    <Chip label="Material" design="material" />
  </ThemeProvider>
);
```
