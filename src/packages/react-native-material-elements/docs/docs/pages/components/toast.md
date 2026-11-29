# Toast

The `Toast` shows a brief, non-blocking message that disappears by itself. It is driven by an imperative API, `toast.show({...})` and `toast.hide()`, so a message can be shown from anywhere (event handlers, API clients, stores) without wiring state. In the iOS design it is a translucent rounded banner at the top of the screen, in the Material design it is a compact Material 3 toast.

For a message with an action button see the [Snackbar](/components/snackbar).

## Import

```tsx
import { Toast, toast } from 'react-native-material-elements';
```

## Usage

`Toast` is the host that renders the messages. **Mount it once** near the root of the app, after the rest of the UI so it is drawn above it, then call `toast.show` from anywhere.

```tsx
import React from 'react';
import { Button, Toast, toast } from 'react-native-material-elements';

export const App = () => (
  <>
    <Screen />
    <Toast />
  </>
);

const Screen = () => <Button label="Save" onPress={() => toast.show({ message: 'Profile updated', type: 'success' })} />;
```

Calls to `toast.show` while no `Toast` is mounted are ignored. Showing a toast while another one is visible replaces it.

## Imperative API

| Method                             | Description                                                        |
| ---------------------------------- | ------------------------------------------------------------------ |
| `toast.show(options)`              | Shows a toast, see [Options](#options).                            |
| `toast.hide()`                     | Hides the current toast. It does nothing when no toast is visible. |
| `toast.info(message, options?)`    | Shortcut for `toast.show({ ...options, message, type: 'info' })`.  |
| `toast.success(message, options?)` | Shortcut for the `success` type.                                   |
| `toast.warning(message, options?)` | Shortcut for the `warning` type.                                   |
| `toast.error(message, options?)`   | Shortcut for the `error` type.                                     |

The events are emitted with `DeviceEventEmitter`, their names are exported as `SHOW_TOAST_MESSAGE` and `HIDE_TOAST_MESSAGE`.

### Options

| Property          | Type                                          | Default                         | Description                                                                                            |
| ----------------- | --------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `message`         | `string`                                      | -                               | Message of the toast.                                                                                  |
| `title?`          | `string`                                      | -                               | Bold line shown above the message.                                                                     |
| `type?`           | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'`                        | Kind of the toast, it sets the color and glyph of the default icon.                                    |
| `duration?`       | `number`                                      | `duration` of the `Toast`       | Milliseconds before the toast hides itself. `0` (or less) keeps it until `toast.hide()` or a swipe.    |
| `position?`       | `'top' \| 'bottom'`                           | `position` of the `Toast`       | Edge of the screen the toast appears at.                                                               |
| `icon?`           | `React.ReactNode \| null`                     | icon of the `type`              | Custom icon. Omit it for the default icon, pass `null` to render no icon.                              |
| `onHide?`         | `() => void`                                  | -                               | Called once when the toast starts hiding: timeout, swipe, `toast.hide()` or replaced by another toast. |
| `swipeToDismiss?` | `boolean`                                     | `swipeToDismiss` of the `Toast` | Overrides the `swipeToDismiss` prop of the `Toast` for this toast.                                     |

## Props

The props of the `Toast` host are the defaults of every toast, the [options](#options) of a single toast win over them. `Toast` also accepts the props of React Native's `View`, they are applied to the toast container.

| Property          | Type                         | Default                                       | Description                                                                                                                               |
| ----------------- | ---------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `position?`       | `'top' \| 'bottom'`          | `'top'` in iOS design, `'bottom'` in Material | Default edge of the screen.                                                                                                               |
| `duration?`       | `number`                     | `3000`                                        | Default duration in milliseconds. `0` (or less) means the toast stays until it is hidden.                                                 |
| `swipeToDismiss?` | `boolean`                    | `true`                                        | Whether a toast can be swiped away, towards the edge it is anchored to.                                                                   |
| `extraSpace?`     | `number`                     | `0`                                           | Extra distance in pixels from the anchored edge, e.g. to clear a tab bar.                                                                 |
| `style?`          | `StyleProp<ViewStyle>`       | -                                             | Styles of the toast container.                                                                                                            |
| `sx?`             | [Styles](/utils/base-styles) | -                                             | Additional styles of the toast container using the base styles.                                                                           |
| `testID?`         | `string`                     | `'toast'`                                     | `testID` of the toast. Derived ids: `<testID>-container`, `-icon`, `-title` and `-message`.                                               |
| `design?`         | `'material' \| 'ios'`        | `'material'`                                  | Visual language of the toast. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the Material design the `Toast` is a compact Material 3 toast: an inverse surface from the theme (so every `themeVersion` and dark mode apply) with `8` px corners, elevation, light text and a colored round icon. It appears at the bottom by default.

In the iOS design it is a rounded banner (`22` px radius) at the top of the screen, with a translucent iOS elevated background that gives a blurred look (no blur library is used), a hairline border, a soft iOS shadow instead of an elevation, system label colors and system accent colors for the icon. The title is semibold and the message uses the secondary label color.

## Examples

### Types, title and duration

```tsx
toast.success('Saved to your library');
toast.error('Upload failed', { title: 'Network error', duration: 6000 });
toast.show({ type: 'warning', message: 'Battery below 10%', position: 'top' });
```

### Persistent toast with a custom icon

```tsx
toast.show({
  message: 'Uploading photos…',
  duration: 0,
  icon: <ActivityIndicator size="small" />,
  swipeToDismiss: false,
});

// later
toast.hide();
```

### iOS banner with a callback

```tsx
import { Toast, ThemeProvider, toast } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Screen />
    <Toast extraSpace={8} />
  </ThemeProvider>
);

toast.show({
  title: 'Message sent',
  message: 'Delivered to 3 people',
  type: 'success',
  onHide: () => analytics.track('toast_hidden'),
});
```

## Notes

- Mount a single `Toast` per app. With several hosts mounted every host shows the toast.
- The host renders an absolutely positioned view above the rest of the screen, so it must be a sibling placed after the screen content (or inside the root `ThemeProvider`). It is not rendered in a `Modal`: a toast is not shown above an open `Modal`, mount another host inside the modal if needed.
- At the top the toast keeps clear of the status bar and the notch with a built-in offset, use `extraSpace` for extra room.
- The toast is announced to screen readers (`accessibilityRole="alert"` and a polite live region).
