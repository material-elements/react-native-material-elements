# Rating

The `Rating` component displays and collects a rating as a row of stars. Use it to let people rate something, or in `readOnly` mode to show an average score. The stars are drawn with the `★` text glyph, so no icon library is needed, and custom icons can be rendered through `icon` and `emptyIcon`.

## Import

```tsx
import { Rating } from 'react-native-material-elements';
```

## Usage

The rating is uncontrolled with `defaultValue`, or controlled with `value` and `onChange`.

```tsx
import React, { useState } from 'react';
import { Rating } from 'react-native-material-elements';

export const Example = () => {
  const [rating, setRating] = useState(3);

  return <Rating value={rating} onChange={setRating} />;
};
```

## Props

`Rating` renders a `View`, so it accepts the `View` props (such as `accessibilityLabel`) except `children` and `style`. The `ref` points to the root `View`.

| Property              | Type                                                                       | Default                 | Description                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `value?`              | `number`                                                                   | -                       | Controlled rating. It is rounded to `precision` and clamped between `0` and `max`. Invalid numbers render as `0`.                          |
| `defaultValue?`       | `number`                                                                   | `0`                     | Initial rating of the uncontrolled component.                                                                                              |
| `max?`                | `number`                                                                   | `5`                     | Number of stars. It is floored and never lower than `1`, invalid numbers fall back to `5`.                                                 |
| `precision?`          | `1 \| 0.5`                                                                 | `1`                     | Smallest rating step. With `0.5` pressing the left half of a star selects a half star. Any other number behaves like `1`.                  |
| `onChange?`           | `(value: number) => void`                                                  | -                       | Called with the new rating when the user presses a star or uses an accessibility action. It is not called when the rating does not change. |
| `readOnly?`           | `boolean`                                                                  | `false`                 | Displays the rating without any interaction.                                                                                               |
| `disabled?`           | `boolean`                                                                  | `false`                 | Disables the interaction and dims the component (`0.38` opacity, iOS design: `0.4`).                                                       |
| `allowClear?`         | `boolean`                                                                  | `false`                 | Pressing the current rating again resets it to `0`.                                                                                        |
| `size?`               | `number`                                                                   | `32` (iOS design: `28`) | Size of every star in points.                                                                                                              |
| `color?`              | `ColorValue`                                                               | theme `amber[500]`      | Color of the filled stars (iOS design: system yellow).                                                                                     |
| `emptyColor?`         | `ColorValue`                                                               | theme `gray[300]`       | Color of the empty stars (iOS design: iOS gray).                                                                                           |
| `icon?`               | `(props: { index: number; size: number; color: ColorValue }) => ReactNode` | `★` glyph               | Renders the filled icon. `color` is the `color` prop.                                                                                      |
| `emptyIcon?`          | `(props: { index: number; size: number; color: ColorValue }) => ReactNode` | `★` glyph               | Renders the empty icon. `color` is the `emptyColor` prop.                                                                                  |
| `gap?`                | `number`                                                                   | theme `spacing.sm`      | Space between the stars.                                                                                                                   |
| `style?`              | `StyleProp<ViewStyle>`                                                     | -                       | Styles of the rating container.                                                                                                            |
| `sx?`                 | [Styles](/utils/base-styles)                                               | -                       | Additional styles of the container using the base styles.                                                                                  |
| `testID?`             | `string`                                                                   | `'rating'`              | Test id of the root. Stars use `${testID}-star-{n}` (starting at `1`) and the filled part of a star `${testID}-star-{n}-fill`.             |
| `accessibilityLabel?` | `string`                                                                   | `'Rating'`              | Accessibility label of the rating.                                                                                                         |
| `design?`             | `'material' \| 'ios'`                                                      | `'material'`            | Visual language of the rating. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

- **Material** - `32` pt amber stars (theme `amber[500]`). A pressed star briefly scales up with a spring animation.
- **iOS** - `28` pt system yellow stars with an iOS gray for the empty ones. A pressed star fades to `0.3` opacity, there is no scale animation or ripple. A disabled rating is dimmed to `0.4` opacity.

`color`, `emptyColor`, `size`, `icon` and `emptyIcon` override the defaults of both designs. Colors come from the active theme, so the theme versions (`v1` to `v5`) and dark mode are supported.

## Examples

### Half star precision

```tsx
const [rating, setRating] = useState(3.5);

<Rating value={rating} onChange={setRating} precision={0.5} size={36} />;
```

### Read only average

```tsx
<Rating readOnly value={4.5} precision={0.5} size={18} accessibilityLabel="Average rating" />
```

### Custom icons

```tsx
<Rating
  defaultValue={2}
  max={5}
  color="#E91E63"
  emptyColor="#F8BBD0"
  icon={({ size, color }) => <Text style={{ fontSize: size, color }}>♥</Text>}
  emptyIcon={({ size, color }) => <Text style={{ fontSize: size, color }}>♥</Text>}
/>
```

### iOS design

```tsx
<Rating design="ios" defaultValue={4} allowClear onChange={value => console.log(value)} />
```

## Notes

- With `precision={0.5}` a half star is drawn by clipping the filled icon to half of the empty one, so custom icons work as well.
- Accessibility: the rating is a single `adjustable` element with an `accessibilityValue` (for example `3 out of 5`) and `increment` / `decrement` actions that move by `precision`. When `readOnly` it uses the `image` role instead.
- In controlled mode the rating only changes when you update `value` in `onChange`.
