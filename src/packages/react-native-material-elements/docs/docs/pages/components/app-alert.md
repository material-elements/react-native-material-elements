# AppAlert

`appAlert` is a function (not a component) that shows a system alert with a title, a message and confirm/cancel buttons. Use it for quick confirmations that do not need custom content. On iOS it always shows the native `UIAlertController`; on Android it shows the native alert dialog, or the iOS styled alert when the optional `AppAlertHost` is mounted and the `ios` design is active.

## Import

```tsx
import { appAlert, AppAlertHost } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Button, appAlert } from 'react-native-material-elements';

export const Example: React.FC = () => {
  const confirmDelete = () => {
    appAlert({
      title: 'Delete item',
      message: 'This action cannot be undone.',
      confirmText: 'Delete',
      onConfirm: () => console.log('deleted'),
    });
  };

  return <Button label="Delete" onPress={confirmDelete} />;
};
```

## Props

### `appAlert(options)`

| Property            | Type                  | Default                                                 | Description                                                                                                                      |
| ------------------- | --------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `title?`            | `string`              | `'Alert'`                                               | Title of the alert.                                                                                                              |
| `message?`          | `string`              | `'Default message'`                                     | Message of the alert.                                                                                                            |
| `buttons?`          | `AlertButton[]`       | -                                                       | Custom buttons. When provided they are used as they are and `confirmText`, `cancelText`, `onConfirm` and `onCancel` are ignored. |
| `showCancelButton?` | `boolean`             | `true`                                                  | Shows the cancel button. When `false` only the confirm button is shown.                                                          |
| `confirmText?`      | `string`              | `'OK'`                                                  | Text of the confirm button.                                                                                                      |
| `cancelText?`       | `string`              | `'Cancel'`                                              | Text of the cancel button.                                                                                                       |
| `onConfirm?`        | `() => void`          | -                                                       | Called when the confirm button is pressed.                                                                                       |
| `onCancel?`         | `() => void`          | -                                                       | Called when the cancel button is pressed.                                                                                        |
| `options?`          | `AlertOptions`        | -                                                       | Additional native alert options, for example `cancelable` and `onDismiss`.                                                       |
| `design?`           | `'material' \| 'ios'` | ThemeProvider `design` (resolved by the `AppAlertHost`) | Visual design of the alert, see [Design: Material vs iOS](#design-material-vs-ios).                                              |

### `<AppAlertHost />`

| Property  | Type                  | Default                                   | Description                                                                                                         |
| --------- | --------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `design?` | `'material' \| 'ios'` | ThemeProvider `design`, then `'material'` | Design of every alert shown through the host. It wins over the `design` option of `appAlert` and the ThemeProvider. |

## Design: Material vs iOS

The `design` is `'material'` (default) or `'ios'`. Because `appAlert` is a plain function it cannot read the `ThemeProvider`, so the iOS styled alert on Android is drawn by `AppAlertHost`, which can.

- **iOS devices**: the native `UIAlertController` is always used, whatever the design.
- **Android without a host**: the native Android alert dialog is used, exactly as before.
- **Android with a mounted `AppAlertHost`**: the host decides using, in order, its own `design` prop, the `design` option of `appAlert`, then the `ThemeProvider` `design`. For `'ios'` it shows a [Dialog](/components/dialog) in the iOS design: a centered `270` wide, `14` radius alert with a centered title and message and full-width plain text buttons separated by hairlines. Two buttons sit side by side, three or more are stacked. The last button is bold (the preferred action) and `destructive` buttons use the system red. For `'material'` the host calls the native alert.
- Backdrop press and the Android back button dismiss the alert unless `options.cancelable` is `false`; `options.onDismiss` is then called.

Mount the host once, inside the `ThemeProvider`:

```tsx
import { AppAlertHost, ThemeProvider } from 'react-native-material-elements';

export const App: React.FC = () => (
  <ThemeProvider design="ios">
    <Navigation />
    <AppAlertHost />
  </ThemeProvider>
);
```

## Examples

### Confirm and cancel

```tsx
appAlert({
  title: 'Sign out',
  message: 'Do you want to sign out of your account?',
  confirmText: 'Sign out',
  cancelText: 'Stay',
  onConfirm: () => signOut(),
  onCancel: () => console.log('cancelled'),
});
```

### Single button

```tsx
appAlert({ title: 'Saved', message: 'Your changes were saved.', showCancelButton: false });
```

### Custom buttons

```tsx
appAlert({
  title: 'Delete account',
  message: 'All your data will be removed.',
  buttons: [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => deleteAccount() },
  ],
  options: { cancelable: false },
});
```

### iOS design on Android

```tsx
appAlert({ title: 'Update', message: 'A new version is available.', design: 'ios' });
```
