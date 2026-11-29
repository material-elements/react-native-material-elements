# Menu

The `Menu` component displays a floating panel of content, such as a list of actions, anchored to another element. It is rendered in a modal `Portal`, so it appears above the rest of the screen and can be dismissed by the user. Use it for context menus and overflow actions.

## Import

```tsx
import { Menu } from 'react-native-material-elements';
```

## Usage

The menu is positioned from the measurements of its anchor element, so measure the anchor before opening it.

```tsx
import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import { Button, Menu, MeasureElementRect, Text } from 'react-native-material-elements';

export const Example = () => {
  const anchorRef = useRef<View>(null);
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<MeasureElementRect | null>(null);

  const openMenu = () => {
    anchorRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setAnchorEl({ x, y, width, height, pageX, pageY });
      setOpen(true);
    });
  };

  return (
    <>
      <Button ref={anchorRef} label="Open menu" onPress={openMenu} />
      <Menu open={open} anchorEl={anchorEl} onClose={() => setOpen(false)}>
        <Text>Edit</Text>
        <Text>Delete</Text>
      </Menu>
    </>
  );
};
```

## Props

`Menu` renders an animated `View` inside the portal, so it accepts the `View` props (`style`, `testID`, …) and the flat style props from [Styles](/utils/base-styles). The ref points to the menu `View`.

| Property           | Type                         | Default               | Description                                                                                                    |
| ------------------ | ---------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------- |
| `open`             | `boolean`                    | -                     | Whether the menu is visible.                                                                                   |
| `onClose`          | `() => void`                 | -                     | Called when the menu asks to be closed (for example when the backdrop or the hardware back button is pressed). |
| `anchorEl`         | `MeasureElementRect \| null` | -                     | Measurements (`x`, `y`, `width`, `height`, `pageX`, `pageY`) of the element the menu is attached to.           |
| `elemSpace`        | `number`                     | `3`                   | Space between the menu and the anchor.                                                                         |
| `width`            | `DimensionValue`             | -                     | Width of the menu.                                                                                             |
| `height`           | `DimensionValue`             | -                     | Height of the menu.                                                                                            |
| `fullWidth`        | `boolean`                    | `false`               | Makes the menu 100% wide and removes the horizontal offset from the anchor.                                    |
| `backgroundColor`  | `ColorValue`                 | -                     | Background color of the menu.                                                                                  |
| `borderColor`      | `ColorValue`                 | -                     | Border color of the menu.                                                                                      |
| `menuYPosSpacer`   | `number`                     | `10`                  | Extra vertical spacing used when the menu opens above the anchor because there is no room below.               |
| `screenSideSpacer` | `number`                     | `30`                  | Distance kept from the screen edge, the menu is aligned to the right of the anchor when it would overflow.     |
| `portalTestId`     | `string`                     | `menu-portal-test-id` | Test id of the portal.                                                                                         |
| `portalProps`      | `PortalProps`                | -                     | Props passed to the `Portal` (every `Modal` prop and `modalContainerProps`).                                   |
| `children`         | `ReactNode`                  | -                     | Content of the menu.                                                                                           |
| `style`            | `StyleProp<ViewStyle>`       | -                     | Styles of the menu surface.                                                                                    |
| `design`           | `'material' \| 'ios'`        | -                     | Visual design. Defaults to the `design` of the `ThemeProvider`, then `'material'`.                             |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed the menu uses the `design` of the nearest `ThemeProvider` and falls back to `'material'`. A `design` prop on the menu always wins over the `ThemeProvider`.

In the Material design the menu is a 5 pt rounded surface with a thin gray border and the light gray background.

In the iOS design the menu looks like an iOS context menu on every platform:

- **Shape.** 14 pt corner radius with no extra vertical padding and a hairline border in the iOS separator color.
- **Colors.** The iOS elevated background color, which adapts to light and dark mode. `backgroundColor` and `borderColor` still override them.
- **Shadow.** A large soft iOS shadow. The Android elevation is reset, the shadow is reproduced with a box shadow on Android.
- **Backdrop.** The `design` of the menu is not forwarded to its `Portal`; the backdrop follows the `Portal` design resolution (`ThemeProvider` design, or `portalProps={{ design: 'ios' }}`).

## Examples

### Full width menu

```tsx
<Menu open={open} anchorEl={anchorEl} fullWidth onClose={() => setOpen(false)}>
  <Text>Profile</Text>
  <Text>Settings</Text>
</Menu>
```

### Custom surface

```tsx
<Menu
  open={open}
  anchorEl={anchorEl}
  width={200}
  backgroundColor="#ffffff"
  borderColor="#d1d5db"
  elemSpace={8}
  onClose={() => setOpen(false)}>
  <Text>Share</Text>
</Menu>
```

### iOS design

```tsx
import React from 'react';
import { MeasureElementRect, Menu, Text, ThemeProvider } from 'react-native-material-elements';

interface IOSMenuProps {
  open: boolean;
  anchorEl: MeasureElementRect | null;
  onClose: () => void;
}

export const IOSMenu = ({ open, anchorEl, onClose }: IOSMenuProps) => (
  <ThemeProvider design="ios">
    <Menu open={open} anchorEl={anchorEl} onClose={onClose}>
      <Text>Copy</Text>
      <Text>Paste</Text>
    </Menu>
  </ThemeProvider>
);
```
