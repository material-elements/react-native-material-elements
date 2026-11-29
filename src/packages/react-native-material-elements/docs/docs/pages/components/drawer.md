# Drawer

The `Drawer` is a side navigation panel attached to the left or right edge of the screen. The `temporary` variant slides over the content with a dimmed backdrop and closes with a backdrop press or a swipe, the `persistent` variant sits next to the content in the layout. In the Material design it is a Material 3 navigation drawer with rounded end corners, in the iOS design it is a sidebar with the grouped background and a hairline edge.

## Import

```tsx
import { Drawer } from 'react-native-material-elements';
```

## Usage

The `Drawer` is a controlled component: keep `open` in your state and set it to `false` in `onClose`.

```tsx
import React, { useState } from 'react';
import { Button, Drawer, Text } from 'react-native-material-elements';

export const Example = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button label="Menu" onPress={() => setOpen(true)} />
      <Drawer open={open} onClose={() => setOpen(false)}>
        <Text>Inbox</Text>
        <Text>Sent</Text>
      </Drawer>
    </>
  );
};
```

## Props

`Drawer` also accepts the props of React Native's `View`, they are applied to the drawer panel. The `ref` points to the panel.

| Property                  | Type                          | Default       | Description                                                                                                                                                         |
| ------------------------- | ----------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                    | `boolean`                     | -             | Whether the drawer is open. It slides in and out (or grows and shrinks for `persistent`) when it changes.                                                           |
| `onClose?`                | `() => void`                  | -             | Called on a backdrop press, a swipe, the hardware back button and the accessibility escape gesture. It must set `open` to `false`, otherwise the drawer snaps back. |
| `anchor?`                 | `'left' \| 'right'`           | `'left'`      | Edge of the screen the drawer is attached to.                                                                                                                       |
| `width?`                  | `number \| string`            | `300`         | Width in pixels or a percentage string of the window width (e.g. `'80%'`). It never exceeds the window width, invalid values fall back to `300`.                    |
| `variant?`                | `'temporary' \| 'persistent'` | `'temporary'` | `temporary` is modal, above the content, with a backdrop. `persistent` is part of the layout, without backdrop and gestures. See [Variants](#variants).             |
| `dismissOnBackdropPress?` | `boolean`                     | `true`        | Whether a press on the dimmed backdrop calls `onClose`. Only used by `temporary`.                                                                                   |
| `swipeToClose?`           | `boolean`                     | `true`        | Whether swiping the drawer towards its edge calls `onClose`. Only used by `temporary`.                                                                              |
| `children?`               | `React.ReactNode`             | -             | Content of the drawer.                                                                                                                                              |
| `style?`                  | `StyleProp<ViewStyle>`        | -             | Styles of the drawer panel.                                                                                                                                         |
| `sx?`                     | [Styles](/utils/base-styles)  | -             | Additional styles of the drawer panel using the base styles.                                                                                                        |
| `testID?`                 | `string`                      | `'drawer'`    | `testID` of the panel. Derived ids: `<testID>-wrapper`, and for `temporary` also `<testID>-root` and `<testID>-backdrop`.                                           |
| `design?`                 | `'material' \| 'ios'`         | `'material'`  | Visual language of the drawer. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                          |

### Variants

- **`temporary`** - rendered in a React Native `Modal` that covers the whole screen. It has a dimmed backdrop, closes with a backdrop press, the hardware back button or a swipe towards its edge (a `PanResponder` follows the finger, a drag past the middle or a fast flick closes it), and it is announced as modal to screen readers.
- **`persistent`** - rendered in place, as a sibling of your content, so put it in a row layout. Its width animates between `0` and `width`, which makes the sibling content reflow. It has no backdrop, no swipe and no Modal, `onClose` is never called by the drawer itself, close it from your own UI. `anchor` only decides which edge gets the rounded corners or the hairline.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the Material design the `Drawer` is a Material 3 navigation drawer: a theme surface with `16` px rounded corners on the end that faces the content (the right corners for a left drawer), a small elevation for the `temporary` variant and a `32%` black scrim. Colors come from the theme, so every `themeVersion` (`v1` - `v5`) and dark mode apply.

In the iOS design the drawer is a sidebar: the iOS grouped background, square corners, no elevation and a hairline separator on the edge that faces the content, with the iOS dim backdrop. Colors follow the light or dark mode.

## Examples

### Navigation drawer with a right anchor

```tsx
<Drawer open={open} onClose={close} anchor="right" width="80%">
  <Text variation="h5">Settings</Text>
  <Button label="Sign out" onPress={signOut} />
</Drawer>
```

### Persistent sidebar next to the content

```tsx
<View style={{ flex: 1, flexDirection: 'row' }}>
  <Drawer open={sidebarOpen} variant="persistent" width={260}>
    <Navigation />
  </Drawer>
  <View style={{ flex: 1 }}>
    <Button label="Toggle sidebar" onPress={() => setSidebarOpen(prev => !prev)} />
    <Content />
  </View>
</View>
```

### iOS sidebar that can only be closed with a button

```tsx
import { Drawer, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Drawer open={open} onClose={close} dismissOnBackdropPress={false} swipeToClose={false}>
      <Button label="Done" onPress={close} />
    </Drawer>
  </ThemeProvider>
);
```

## Notes

- The temporary drawer stays mounted until the exit animation finishes, so closing it by setting `open` to `false` animates out.
- Content is wrapped in a `SafeAreaView`, so it clears the notch and the home indicator on iOS.
- The backdrop is exposed as a "Close drawer" button for screen readers.
