# Dialog

The `Dialog` component displays a modal popup above the current content, built from `Dialog`, `DialogTitle`, `DialogContent`, `DialogContentText` and `DialogActions`. Use it to ask for a decision or to present focused content that needs the user's attention. For a quick system confirmation see [AppAlert](/components/app-alert).

## Import

```tsx
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from 'react-native-material-elements';

export const Example: React.FC = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button label="Open" onPress={() => setVisible(true)} />
      <Dialog visible={visible} onClose={() => setVisible(false)}>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent>
          <DialogContentText>We will send you updates occasionally.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variation="text" label="Close" onPress={() => setVisible(false)} />
        </DialogActions>
      </Dialog>
    </>
  );
};
```

## Props

### Dialog

`Dialog` renders a [Portal](/components/portal) (a React Native `Modal`), so it also accepts every `Modal` prop (for example `onRequestClose`, `onShow`, `statusBarTranslucent`) and the Portal props `origin` and `modalContainerProps`. The `animationType` defaults to `'fade'` and the modal is transparent.

| Property                | Type                                                                       | Default                                   | Description                                                                                                   |
| ----------------------- | -------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `visible?`              | `boolean`                                                                  | -                                         | Whether the dialog is visible.                                                                                |
| `onClose?`              | `() => void`                                                               | -                                         | Called when the area outside the dialog is pressed, use it to hide the dialog.                                |
| `children?`             | `ReactNode`                                                                | -                                         | Content of the dialog, usually the dialog sub-components.                                                     |
| `dialogContainerProps?` | `Omit<BoxProps, 'children'>`                                               | -                                         | Props passed to the dialog container [Box](/components/box). Its `style` is applied after the default styles. |
| `modalContainerProps?`  | `Omit<ModalContainerProps, 'origin'>`                                      | -                                         | Props for the full screen container behind the dialog, see [Portal](/components/portal).                      |
| `fullWidth?`            | `boolean`                                                                  | `false`                                   | Makes the dialog as wide as its parent (`100%`).                                                              |
| `maxWidth?`             | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                                     | `'90%'` width                             | Maximum width of the dialog: `xs` 25%, `sm` 35%, `md` 50%, `lg` 70%, `xl` 85%. Ignored in the `ios` design.   |
| `borderRadius?`         | `number`                                                                   | `10` (`14` in the `ios` design)           | Corner radius of the dialog.                                                                                  |
| `origin?`               | `'center' \| 'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'center'`                                | Origin point of the dialog scale animation.                                                                   |
| `design?`               | `'material' \| 'ios'`                                                      | ThemeProvider `design`, then `'material'` | Visual design of the dialog and of its parts, see [Design: Material vs iOS](#design-material-vs-ios).         |

### DialogTitle

Renders a [Text](/components/text) (`variation="h3"`), so it accepts every `Text` prop, including `color`, `style`, `sx` and `design`. The default color is `gray[50]` (system label color in the `ios` design).

### DialogContentText

Renders a [Text](/components/text) (`variation="h4"`), so it accepts every `Text` prop, including `gutterBottom`, `color`, `style`, `sx` and `design`. The default color is `gray[50]` (system label color in the `ios` design).

### DialogContent

Renders a [Box](/components/box) with padding, so it accepts every Box prop (`style`, `sx`, `children`, ...).

| Property  | Type                  | Default                                           | Description                        |
| --------- | --------------------- | ------------------------------------------------- | ---------------------------------- |
| `design?` | `'material' \| 'ios'` | Design of the parent `Dialog`, then ThemeProvider | Visual design of the content area. |

### DialogActions

Renders a [Box](/components/box) with the action buttons, so it accepts every Box prop.

| Property                        | Type                            | Default                                           | Description                                                       |
| ------------------------------- | ------------------------------- | ------------------------------------------------- | ----------------------------------------------------------------- |
| `align?`                        | `'left' \| 'right' \| 'center'` | `'right'`                                         | Horizontal alignment of the actions. Ignored in the `ios` design. |
| `dialogActionsContainerStyles?` | `ViewStyle`                     | -                                                 | Styles of the container wrapping the actions.                     |
| `design?`                       | `'material' \| 'ios'`           | Design of the parent `Dialog`, then ThemeProvider | Visual design of the actions.                                     |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted the dialog uses the `design` set on the `ThemeProvider`, then `'material'`. A `design` prop on the `Dialog` always wins over the `ThemeProvider`, and the dialog parts (`DialogTitle`, `DialogContent`, `DialogContentText`, `DialogActions`) follow the design of their parent `Dialog` unless they get their own `design` prop.

In the `ios` design the dialog is rendered like a native `UIAlertController`, on every platform:

- The container is `270` wide (`100%` with `fullWidth`), with a `14` corner radius, the system elevated background and no shadow or elevation. `maxWidth` is ignored; `borderRadius` and `dialogContainerProps.style` still override the defaults.
- The backdrop uses the iOS dim (`rgba(0,0,0,0.4)` in light mode, `rgba(0,0,0,0.6)` in dark mode).
- `DialogTitle` is centered, `17` points and semibold. `DialogContentText` is centered, `13` points. `DialogContent` has `16` horizontal and `20` bottom padding.
- `DialogActions` get a hairline top border. Each action fills its cell and is separated from the next by a hairline; up to two actions sit side by side, three or more are stacked. `align` is ignored.
- [Button](/components/button) children become plain full-width text buttons (`variation="text"` unless you set one) and receive the `design`. The last action is bold (the preferred action), the others use a regular weight. Your `labelStyles` still win.

## Examples

### Full width dialog

```tsx
<Dialog visible={visible} onClose={close} fullWidth>
  <DialogTitle>Terms</DialogTitle>
  <DialogContent>
    <DialogContentText gutterBottom>Please accept the terms to continue.</DialogContentText>
  </DialogContent>
  <DialogActions align="center">
    <Button variation="text" label="Accept" onPress={close} />
  </DialogActions>
</Dialog>
```

### iOS design

```tsx
<Dialog design="ios" visible={visible} onClose={close}>
  <DialogTitle>Delete photo?</DialogTitle>
  <DialogContent>
    <DialogContentText>This photo will be removed from all your devices.</DialogContentText>
  </DialogContent>
  <DialogActions>
    <Button label="Cancel" onPress={close} />
    <Button label="Delete" onPress={confirmDelete} />
  </DialogActions>
</Dialog>
```

### iOS design for the whole app

```tsx
<ThemeProvider design="ios">
  <Dialog visible={visible} onClose={close}>
    <DialogTitle>Notice</DialogTitle>
    <DialogActions>
      <Button label="OK" onPress={close} />
    </DialogActions>
  </Dialog>
</ThemeProvider>
```

## Accessibility

Pass `onRequestClose` to handle the Android back button, and `onClose` to dismiss the dialog when the area outside is pressed.
