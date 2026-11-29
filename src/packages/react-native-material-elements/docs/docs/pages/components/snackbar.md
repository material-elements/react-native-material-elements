# Snackbar

The `Snackbar` component shows a brief message at the top or bottom of the screen, optionally with an action. Mount it once near the root of the app and show messages from anywhere with the `snackbar.show()` helper. Use it for short feedback about an operation (saved, failed, undo).

## Import

```tsx
import { Snackbar, snackbar } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Button, Snackbar, snackbar } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <>
      <Button label="Save" onPress={() => snackbar.show({ message: 'Changes saved', type: 'success', autoHide: true })} />
      <Snackbar />
    </>
  );
};
```

## Props

### Snackbar

`Snackbar` accepts every `View` prop (they are applied to the animated root view), in addition to the following.

| Property                         | Type                                                                                                                                                                           | Default                                   | Description                                                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `position?`                      | `'top' \| 'bottom'`                                                                                                                                                            | `'bottom'`                                | Position of the snackbar on the screen.                                                                         |
| `horizontal?`                    | `'left' \| 'right'`                                                                                                                                                            | `'left'`                                  | Horizontal alignment of the snackbar, mostly visible on large screens where it is narrower than the screen.     |
| `autoHide?`                      | `boolean`                                                                                                                                                                      | `false`                                   | Hides the snackbar automatically after it is shown. The `autoHide` of a shown message overrides it.             |
| `extraSpace?`                    | `number`                                                                                                                                                                       | `0`                                       | Extra space from the top or the bottom edge.                                                                    |
| `messageMaxLength?`              | `number`                                                                                                                                                                       | -                                         | Maximum length of the message, longer messages are truncated. The `messageMaxLength` of a message overrides it. |
| `snackBarStyle?`                 | `ViewStyle`                                                                                                                                                                    | -                                         | Styles of the snackbar card, applied after the default (material or iOS) styles.                                |
| `snackbarLabelContainerStyles?`  | `StyleProp<ViewStyle>`                                                                                                                                                         | -                                         | Styles of the label container.                                                                                  |
| `labelStyle?`                    | `TextStyle`                                                                                                                                                                    | -                                         | Styles of the message text.                                                                                     |
| `snackbarOptionContainerStyles?` | `StyleProp<ViewStyle>`                                                                                                                                                         | -                                         | Styles of the container of the action button.                                                                   |
| `disableLabelContainerPadding?`  | `boolean`                                                                                                                                                                      | `false`                                   | Removes the left padding of the label container (`10` by default).                                              |
| `successImageSource?`            | `string`                                                                                                                                                                       | built-in success icon                     | Image source of the icon for the `success` type.                                                                |
| `failureImageSource?`            | `string`                                                                                                                                                                       | built-in error icon                       | Image source of the icon for the `error` type.                                                                  |
| `InfoImageSource?`               | `string`                                                                                                                                                                       | built-in info icon                        | Image source of the icon for the `info` type.                                                                   |
| `warningImageSource?`            | `string`                                                                                                                                                                       | built-in warning icon                     | Image source of the icon for the `warning` type.                                                                |
| `actionButtonProps?`             | `Omit<ButtonProps, 'children' \| 'ref' \| 'overrideRootSquareConfig' \| 'overrideRootDisableScaleAnimation' \| 'overrideRootScaleAnimationValue' \| 'overrideRootRippleEdge'>` | -                                         | Props of the action [Button](/components/button), applied after the defaults.                                   |
| `style?`                         | `StyleProp<ViewStyle>`                                                                                                                                                         | -                                         | Styles of the animated root view.                                                                               |
| `design?`                        | `'material' \| 'ios'`                                                                                                                                                          | ThemeProvider `design`, then `'material'` | Visual design of the snackbar, see [Design: Material vs iOS](#design-material-vs-ios).                          |

### snackbar.show(config) and snackbar.hide()

`snackbar.show(config)` displays a message in the mounted `Snackbar`, `snackbar.hide()` hides it. The config has the following properties:

| Property                               | Type                                                                                               | Default  | Description                                                                                         |
| -------------------------------------- | -------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------- |
| `message`                              | `string`                                                                                           | -        | Message to display.                                                                                 |
| `type`                                 | `'error' \| 'info' \| 'success' \| 'warning'`                                                      | -        | Type of the message, it selects the icon.                                                           |
| `variant?`                             | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | -        | Background color variant. Without a variant the snackbar is dark gray. Ignored in the `ios` design. |
| `showActionButton?`                    | `boolean`                                                                                          | -        | Shows an action button.                                                                             |
| `actionButtonLabel?`                   | `string`                                                                                           | `'HIDE'` | Label of the action button.                                                                         |
| `actionButtonOnPress?`                 | `(event: GestureResponderEvent) => void`                                                           | -        | Called when the action button is pressed.                                                           |
| `shouldHideWhenClickedOnActionButton?` | `boolean`                                                                                          | -        | Hides the snackbar when the action button is pressed.                                               |
| `actionButtonItem?`                    | `ReactNode`                                                                                        | -        | Content rendered inside the action button.                                                          |
| `actionButtonStyles?`                  | `StyleProp<ViewStyle>`                                                                             | -        | Styles of the action button.                                                                        |
| `startAdornment?`                      | `ReactNode`                                                                                        | -        | Custom start element replacing the default icon.                                                    |
| `startAdornmentContainerStyles?`       | `StyleProp<ViewStyle>`                                                                             | -        | Declared in the type but not applied by the component at the moment.                                |
| `hideAdornment?`                       | `boolean`                                                                                          | -        | Hides the start icon.                                                                               |
| `messageMaxLength?`                    | `number`                                                                                           | -        | Maximum length of this message. It overrides the `messageMaxLength` prop of the `Snackbar`.         |
| `autoHide?`                            | `boolean`                                                                                          | -        | Hides this message automatically. It overrides the `autoHide` prop of the `Snackbar`.               |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `Snackbar` uses the `design` set on the `ThemeProvider`, then `'material'`. A `design` prop on the `Snackbar` always wins.

In the `ios` design the snackbar is a rounded iOS banner, on every platform:

- A `14` corner radius card with the system elevated background (`#FFFFFF` in light mode, `#1C1C1E` in dark mode), at least `44` high, with a soft iOS shadow. The Android `elevation` is reset to `0` and the shadow is reproduced with a `boxShadow`.
- The message uses the system label color, `15` points regular. The action button is a plain text [Button](/components/button) rendered in the `ios` design with the system blue, `15` points semibold.
- The `variant` of a message is ignored, the banner is always neutral. `snackBarStyle`, `labelStyle` and `actionButtonProps` are applied on top of the iOS defaults.
- The show and hide animations are the same as in the material design.

## Examples

### Message with an action

```tsx
snackbar.show({
  message: 'Message archived',
  type: 'info',
  showActionButton: true,
  actionButtonLabel: 'Undo',
  actionButtonOnPress: () => restoreMessage(),
  shouldHideWhenClickedOnActionButton: true,
});
```

### Top position with a variant

```tsx
<Snackbar position="top" extraSpace={20} autoHide />;

snackbar.show({ message: 'Connection lost', type: 'error', variant: 'error' });
```

### Hide programmatically

```tsx
snackbar.hide();
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <App />
  <Snackbar />
</ThemeProvider>
```

```tsx
<Snackbar design="ios" position="top" />
```
