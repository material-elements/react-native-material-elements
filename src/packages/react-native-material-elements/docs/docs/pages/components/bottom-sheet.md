# BottomSheet

The `BottomSheet` is a draggable surface anchored to the bottom of the screen. People drag it between snap points (for example a peek, a half height and a full height) or drag it down to dismiss it. In the Material design it is a Material 3 modal bottom sheet, in the iOS design it is a sheet with rounded top corners and a grabber.

For a short list of actions use the [ActionSheet](/components/action-sheet) instead.

## Import

```tsx
import { BottomSheet } from 'react-native-material-elements';
```

## Usage

The `BottomSheet` is a controlled component: keep `visible` in your state and set it to `false` in `onClose`.

```tsx
import React, { useState } from 'react';
import { Button, BottomSheet, Text } from 'react-native-material-elements';

export const Example = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button label="Open sheet" onPress={() => setVisible(true)} />
      <BottomSheet
        visible={visible}
        onClose={() => setVisible(false)}
        title="Filters"
        snapPoints={[0.3, 0.6, 0.9]}
        initialSnapIndex={1}>
        <Text>Sheet content</Text>
      </BottomSheet>
    </>
  );
};
```

## Props

`BottomSheet` also accepts the props of React Native's `View`, they are applied to the sheet container. The `ref` points to the sheet container.

| Property                  | Type                         | Default          | Description                                                                                                                                                                                      |
| ------------------------- | ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `visible`                 | `boolean`                    | -                | Whether the sheet is shown.                                                                                                                                                                      |
| `onClose?`                | `() => void`                 | -                | Called on a backdrop press, on a swipe below the lowest snap point, on the hardware back button and on the accessibility escape gesture. It must set `visible` to `false`.                       |
| `snapPoints?`             | `number[]`                   | `[0.5]`          | Heights the sheet can rest at. Values from `0` to `1` are a fraction of the window height, larger values are pixels. The result is capped at the window height. See [Snap points](#snap-points). |
| `initialSnapIndex?`       | `number`                     | `0`              | Index of the snap point the sheet opens at. Out of range values are clamped.                                                                                                                     |
| `onSnapChange?`           | `(index: number) => void`    | -                | Called with the new index when the sheet settles at another snap point after a drag or an accessibility action. It is not called when the sheet opens.                                           |
| `dismissOnBackdropPress?` | `boolean`                    | `true`           | Whether a press on the dimmed backdrop calls `onClose`.                                                                                                                                          |
| `swipeToDismiss?`         | `boolean`                    | `true`           | Whether dragging the sheet below its lowest snap point calls `onClose`. When `false` the sheet always settles at a snap point.                                                                   |
| `showHandle?`             | `boolean`                    | `true`           | Whether to show the drag handle (Material) or the grabber (iOS).                                                                                                                                 |
| `title?`                  | `string`                     | -                | Title shown below the handle.                                                                                                                                                                    |
| `children?`               | `React.ReactNode`            | -                | Content of the sheet.                                                                                                                                                                            |
| `style?`                  | `StyleProp<ViewStyle>`       | -                | Styles of the sheet container.                                                                                                                                                                   |
| `sx?`                     | [Styles](/utils/base-styles) | -                | Additional styles of the sheet container using the base styles.                                                                                                                                  |
| `testID?`                 | `string`                     | `'bottom-sheet'` | `testID` of the sheet. Derived ids: `<testID>-root`, `-backdrop`, `-wrapper`, `-handle` and `-title`.                                                                                            |
| `design?`                 | `'material' \| 'ios'`        | `'material'`     | Visual language of the sheet. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                                        |

### Snap points

- The values are sorted ascending and duplicates are removed, so `snapPoints[0]` is the smallest height. `initialSnapIndex` and `onSnapChange` use this sorted order.
- Invalid values (`NaN`, `0`, negative numbers) are ignored. If no valid value is left, the sheet uses a single snap point at half of the window height.
- The sheet is as tall as its largest snap point. At a lower snap point the bottom of the content is below the screen edge, add bottom padding to scrollable content when you need to reach it.

### Dragging

Drag the sheet up or down. On release the sheet settles at the snap point closest to the position it would reach with the velocity of the gesture. Below the lowest snap point `onClose` is called, if the parent does not hide the sheet it snaps back.

The handle is an adjustable element for screen readers: the `increment` and `decrement` accessibility actions move the sheet to the next or previous snap point.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the Material design the `BottomSheet` is a Material 3 modal bottom sheet: a theme surface with `28` px rounded top corners, a small elevation, a `32` x `4` drag handle and a `32%` black scrim. Colors come from the theme, so every `themeVersion` (`v1` - `v5`) and dark mode apply.

In the iOS design the sheet has `20` px rounded top corners, the iOS elevated background (no elevation or Material shadow), a `36` x `5` grabber, a centered semibold title and the iOS dim backdrop. Colors follow the light or dark mode.

## Examples

### Snap between a peek and full height

```tsx
const [index, setIndex] = useState(0);

<BottomSheet
  visible={visible}
  onClose={close}
  snapPoints={[160, 0.5, 0.9]}
  onSnapChange={setIndex}
  title={index === 2 ? 'Everything' : 'Details'}>
  <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>{content}</ScrollView>
</BottomSheet>;
```

### Modal that can only be closed with a button

```tsx
<BottomSheet visible={visible} onClose={close} dismissOnBackdropPress={false} swipeToDismiss={false} showHandle={false}>
  <Text>Accept the terms to continue</Text>
  <Button label="Accept" onPress={accept} />
</BottomSheet>
```

### iOS design

```tsx
import { BottomSheet, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <BottomSheet visible={visible} onClose={close} title="Share" snapPoints={[0.4, 0.8]}>
      {shareTargets}
    </BottomSheet>
  </ThemeProvider>
);
```

## Notes

- The sheet is rendered in a React Native `Modal`, it covers the whole screen and does not need a `Portal`. It stays mounted until the exit animation finishes.
- Drags are handled by a `PanResponder`: vertical drags that start inside the sheet move it, children that handle their own gestures (for example a `ScrollView`) keep them.
- The sheet has `accessibilityViewIsModal`, the backdrop is exposed as a "Close" button and the title is a header.
