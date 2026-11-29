# Skeleton

The `Skeleton` component is a pulsing placeholder that shows the rough shape of content while it loads. Use it instead of a spinner when you know the layout that will be displayed.

## Import

```tsx
import { Skeleton } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Skeleton } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return <Skeleton sx={{ w: 200, h: 20, r: 4 }} />;
};
```

## Props

`Skeleton` renders an animated [Box](/components/box), so it accepts every Box prop (`View` props, `sx`, `style`, flat style props and `children`).

| Property             | Type                         | Default                                                                           | Description                                                                                                           |
| -------------------- | ---------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `animationDuration?` | `number`                     | `1000`                                                                            | Duration in milliseconds of each fade step (fade in, then fade out) of the pulse animation.                           |
| `backgroundColor?`   | `ColorValue`                 | `gray[400]` in light mode, `gray[800]` in dark mode (`gray5` in the `ios` design) | Fill color of the placeholder.                                                                                        |
| `sx?`                | [Styles](/utils/base-styles) | -                                                                                 | Additional base styles, use it to set the size and the shape.                                                         |
| `style?`             | `StyleProp<ViewStyle>`       | -                                                                                 | Custom styles. In the `material` design it replaces the built-in animated opacity and background, see the note below. |
| `design?`            | `'material' \| 'ios'`        | ThemeProvider `design`, then `'material'`                                         | Visual design of the placeholder, see [Design: Material vs iOS](#design-material-vs-ios).                             |

Notes:

- The placeholder has no size by default, always give it a width and a height (with `sx`, flat style props or `style`).
- In the `material` design a `style` prop replaces the animated `opacity` and the background color of the placeholder. Use `sx` or the flat style props for sizing, or include `backgroundColor` yourself when you use `style`.

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the component always wins.

In the `ios` design the placeholder uses the iOS system gray fill (`#E5E5EA` in light mode, `#2C2C2E` in dark mode) with a soft `8` corner radius. The same pulse animation is used. Differences to know:

- `backgroundColor` still overrides the fill.
- `style` is merged on top of the iOS defaults (the animated opacity is kept), so use `style={{ borderRadius: 4 }}` to change the radius. A `borderRadius` set with `sx` or a flat style prop is overridden by the iOS radius.

## Examples

### Text lines

```tsx
<Box sx={{ p: 16 }}>
  <Skeleton sx={{ w: '60%', h: 16, r: 4, mb: 8 }} />
  <Skeleton sx={{ w: '100%', h: 12, r: 4, mb: 8 }} />
  <Skeleton sx={{ w: '80%', h: 12, r: 4 }} />
</Box>
```

### Avatar and text placeholder

```tsx
<Box sx={{ fDirection: 'row', items: 'center' }}>
  <Skeleton sx={{ w: 48, h: 48, r: 24 }} />
  <Skeleton sx={{ w: 160, h: 16, r: 4, ms: 12 }} />
</Box>
```

### Faster pulse and custom color

```tsx
<Skeleton animationDuration={500} backgroundColor="#d0d0d0" sx={{ w: 120, h: 24 }} />
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <Skeleton sx={{ w: 200, h: 20 }} />
  <Skeleton design="material" sx={{ w: 200, h: 20, mt: 8 }} />
</ThemeProvider>
```
