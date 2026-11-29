# Portal

The `Portal` component renders its children above the rest of the application inside a transparent React Native `Modal`. It is the building block of [Dialog](/components/dialog) and [Backdrop](/components/backdrop); use it directly for custom overlays such as popups or tooltips. The `ModalContainer` component, documented below, is the full screen container that dims the screen behind the content.

## Import

```tsx
import { Portal, ModalContainer } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { Box, Button, Portal, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button label="Show" onPress={() => setVisible(true)} />
      <Portal
        visible={visible}
        onClose={() => setVisible(false)}
        modalContainerProps={{ style: { alignItems: 'center', justifyContent: 'center' } }}>
        <Box sx={{ p: 20, bg: 'white', r: 10 }}>
          <Text color="black">Hello from the portal</Text>
        </Box>
      </Portal>
    </>
  );
};
```

## Props

### Portal

`Portal` accepts every React Native `Modal` prop (for example `visible`, `onRequestClose`, `onShow`, `statusBarTranslucent`) in addition to the following. It sets `transparent` and `animationType="slide"` by default, both can be overridden.

| Property               | Type                                                                       | Default                                   | Description                                                                            |
| ---------------------- | -------------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------- |
| `children?`            | `ReactNode`                                                                | -                                         | Content rendered inside the portal.                                                    |
| `visible?`             | `boolean`                                                                  | -                                         | Whether the portal is visible.                                                         |
| `onClose?`             | `() => void`                                                               | -                                         | Called when the area outside the content is pressed, use it to hide the portal.        |
| `origin?`              | `'center' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'center'`                                | Origin point of the scale animation of the content.                                    |
| `modalContainerProps?` | `Omit<ModalContainerProps, 'origin'>`                                      | -                                         | Props for the [ModalContainer](#modalcontainer) wrapping the content.                  |
| `design?`              | `'material' \| 'ios'`                                                      | ThemeProvider `design`, then `'material'` | Visual design of the backdrop, see [Design: Material vs iOS](#design-material-vs-ios). |

### ModalContainer

`ModalContainer` renders a [Box](/components/box), so it also accepts every `View` prop, `style` and `sx`. It dims the screen, scales the content in with a spring animation and calls `onClose` when pressed.

| Property             | Type                                                                       | Default                                   | Description                                |
| -------------------- | -------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------ |
| `onClose?`           | `() => void`                                                               | -                                         | Called when the container is pressed.      |
| `visible?`           | `boolean`                                                                  | -                                         | Drives the open and close scale animation. |
| `origin?`            | `'center' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'center'`                                | Origin point of the scale animation.       |
| `rootWrapperTestID?` | `string`                                                                   | -                                         | `testID` of the pressable root wrapper.    |
| `design?`            | `'material' \| 'ios'`                                                      | ThemeProvider `design`, then `'material'` | Visual design of the backdrop.             |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the component always wins.

Only the backdrop changes in the `ios` design: the dim behind the content is the iOS system overlay, `rgba(0,0,0,0.4)` in light mode and `rgba(0,0,0,0.6)` in dark mode, instead of the Material `rgba(0,0,0,0.5)`. The content is yours, so its look is up to you. `Portal` passes its `design` to the `ModalContainer`, and a `style` in `modalContainerProps` is still applied on top.

## Examples

### Scale from a corner

```tsx
<Portal visible={visible} onClose={close} origin="top-right">
  <Box sx={{ p: 16, bg: 'white', r: 8 }}>
    <Text color="black">Menu</Text>
  </Box>
</Portal>
```

### Fade animation

```tsx
<Portal visible={visible} onClose={close} animationType="fade" onRequestClose={close}>
  <Text>Content</Text>
</Portal>
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <Portal visible={visible} onClose={close} animationType="fade">
    <Box sx={{ p: 20, bg: 'white', r: 14 }}>
      <Text color="black">iOS dim behind the content</Text>
    </Box>
  </Portal>
</ThemeProvider>
```
