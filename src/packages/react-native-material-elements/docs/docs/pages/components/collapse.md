# Collapse

The `Collapse` component animates the height of its content to expand and collapse it. Use it for details sections, FAQs and "show more" areas. The height is measured with `onLayout` and animated with `Animated`, so it works with content of any height, even when that height changes while it is open.

## Import

```tsx
import { Collapse } from 'react-native-material-elements';
```

## Usage

`Collapse` is controlled: pass `open` (or its alias `isOpen`) and flip it from your own state.

```tsx
import React, { useState } from 'react';
import { Text } from 'react-native';
import { Button, Collapse } from 'react-native-material-elements';

export const Example = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setOpen(value => !value)}>Toggle</Button>
      <Collapse open={open}>
        <Text>Hidden details that slide into view.</Text>
      </Collapse>
    </>
  );
};
```

## Props

`Collapse` renders an animated `View`, so it accepts the `View` props except `style`. The `ref` points to the animated container.

| Property           | Type                         | Default                   | Description                                                                                                                                                         |
| ------------------ | ---------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open?`            | `boolean`                    | `false`                   | Expands the content when `true`.                                                                                                                                    |
| `isOpen?`          | `boolean`                    | `false`                   | Alias of `open`. `open` wins when both are set.                                                                                                                     |
| `duration?`        | `number`                     | `300` (iOS design: `250`) | Duration of the animation in milliseconds. Negative or invalid numbers fall back to the default.                                                                    |
| `collapsedHeight?` | `number`                     | `0`                       | Height in points that stays visible while collapsed. Negative or invalid numbers behave like `0`.                                                                   |
| `onToggleEnd?`     | `(open: boolean) => void`    | -                         | Called with the new state when an expand or collapse animation finishes. It is not called on mount or when the animation is interrupted.                            |
| `unmountOnExit?`   | `boolean`                    | `false`                   | Unmounts the children after the collapse animation and mounts them again when opening. Content that is open on mount stays mounted until it is collapsed.           |
| `children?`        | `ReactNode`                  | -                         | The collapsible content.                                                                                                                                            |
| `style?`           | `StyleProp<ViewStyle>`       | -                         | Styles of the animated container (it uses `overflow: 'hidden'`).                                                                                                    |
| `contentStyle?`    | `StyleProp<ViewStyle>`       | -                         | Styles of the view that wraps the children and is measured.                                                                                                         |
| `sx?`              | [Styles](/utils/base-styles) | -                         | Additional styles of the container using the base styles.                                                                                                           |
| `testID?`          | `string`                     | `'collapse'`              | Test id of the container. The measured content wrapper uses `${testID}-content`.                                                                                    |
| `design?`          | `'material' \| 'ios'`        | `'material'`              | Changes the easing curve and the default duration only. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

`Collapse` has no visuals of its own, the design only changes the motion:

- **Material** - `300` ms. Expanding uses the Material 3 emphasized decelerate curve (`cubic-bezier(0.05, 0.7, 0.1, 1)`) and collapsing uses the emphasized accelerate curve (`cubic-bezier(0.3, 0, 0.8, 0.15)`).
- **iOS** - `250` ms with a smooth ease-in-out curve (`cubic-bezier(0.42, 0, 0.58, 1)`) in both directions.

An explicit `duration` overrides the default duration of both designs.

## Examples

### FAQ item

```tsx
const [open, setOpen] = useState(false);

<>
  <Pressable onPress={() => setOpen(value => !value)}>
    <Text>How do I reset my password?</Text>
  </Pressable>
  <Collapse open={open} contentStyle={{ paddingVertical: 8 }}>
    <Text>Open Settings, choose Security and tap Reset password.</Text>
  </Collapse>
</>;
```

### Preview with a collapsed height

```tsx
<Collapse open={expanded} collapsedHeight={48} duration={400} onToggleEnd={isOpen => console.log('finished', isOpen)}>
  <Text>{longDescription}</Text>
</Collapse>
```

### Lazy content

```tsx
<Collapse open={open} unmountOnExit design="ios">
  <ExpensiveList />
</Collapse>
```

## Notes

- The children are laid out in an absolutely positioned wrapper that is measured, so the expanded height follows the content when it changes. Before the first measurement an initially open `Collapse` is as high as `collapsedHeight`.
- While fully collapsed (`collapsedHeight` of `0`) the content is hidden from screen readers. The container always exposes `accessibilityState={{ expanded }}`.
- With `unmountOnExit` and a `collapsedHeight` above `0` the collapsed area is empty because the children are unmounted.
- The height animation cannot use the native driver, so it runs on the JavaScript thread.
