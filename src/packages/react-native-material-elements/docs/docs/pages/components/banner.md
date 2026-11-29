# Banner

The `Banner` is an inline notice that sits in the flow of the screen and stays until the user acts on it. It shows a short `title` and `message`, a leading icon tinted by its `type`, optional `actions` and an optional dismiss button, and animates in and out with the `visible` prop.

For transient messages use the [`Snackbar`](/components/snackbar), for modal confirmations the [`Dialog`](/components/dialog).

## Import

```tsx
import { Banner } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Banner } from 'react-native-material-elements';

export const Example = () => (
  <Banner
    type="warning"
    title="Storage almost full"
    message="You have used 95% of your storage."
    actions={[{ label: 'Manage', onPress: () => {} }, { label: 'Dismiss' }]}
  />
);
```

Without `visible` the banner is uncontrolled: it is shown and hides itself when its dismiss button is pressed.

## Props

`Banner` accepts the props of a `View` (for example `accessibilityLabel`) except `style`. The `ref` points to the animated container.

| Property             | Type                                          | Default               | Description                                                                                                                                |
| -------------------- | --------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `title?`             | `React.ReactNode`                             | -                     | Bold heading of the banner.                                                                                                                |
| `message?`           | `React.ReactNode`                             | -                     | Body text of the banner.                                                                                                                   |
| `children?`          | `React.ReactNode`                             | -                     | Additional content rendered below the message.                                                                                             |
| `type?`              | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'`              | Semantic type, sets the colors and the default icon glyph.                                                                                 |
| `icon?`              | `ThemedIconProp \| false`                     | glyph of the type     | Leading icon: a node or a `(theme) => node` function. The default is a small filled circle with an `i`, `✓`, `!` or `✕`. `false` hides it. |
| `actions?`           | `BannerAction[]`                              | -                     | Buttons rendered below the message. See [BannerAction](#banneraction).                                                                     |
| `dismissible?`       | `boolean`                                     | `true` with `onClose` | Shows the dismiss button. By default it is shown when `onClose` is passed.                                                                 |
| `onClose?`           | `() => void`                                  | -                     | Called when the dismiss button is pressed.                                                                                                 |
| `visible?`           | `boolean`                                     | -                     | Controls the visibility with an enter and exit animation. When omitted the banner is uncontrolled and hides itself after being dismissed.  |
| `animationDuration?` | `number`                                      | `200`                 | Duration in milliseconds of the fade and slide animation. `0` disables the animation.                                                      |
| `design?`            | `'material' \| 'ios'`                         | `'material'`          | Visual language. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).               |
| `style?`             | `StyleProp<ViewStyle>`                        | -                     | Styles of the banner container.                                                                                                            |
| `sx?`                | [Styles](/utils/base-styles)                  | -                     | Additional styles of the container using the base styles.                                                                                  |
| `titleStyle?`        | `StyleProp<TextStyle>`                        | -                     | Styles of the title text.                                                                                                                  |
| `messageStyle?`      | `StyleProp<TextStyle>`                        | -                     | Styles of the message text.                                                                                                                |
| `testID?`            | `string`                                      | `'banner-test-id'`    | `testID` of the container. Other parts use `<testID>-icon`, `<testID>-close` and `<testID>-action-<index>`.                                |

### BannerAction

| Property    | Type         | Default                   | Description                        |
| ----------- | ------------ | ------------------------- | ---------------------------------- |
| `label`     | `string`     | -                         | Text of the action.                |
| `onPress?`  | `() => void` | -                         | Called when the action is pressed. |
| `disabled?` | `boolean`    | `false`                   | Disables the action.               |
| `testID?`   | `string`     | `<testID>-action-<index>` | `testID` of the action.            |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Part    | Material                                                                                                | iOS                                                                                                |
| ------- | ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Surface | Full-width M3 banner surface tinted with the lightest shade of the type color and a thin bottom border. | Rounded `14` card tinted with the iOS system color of the type at `12%` opacity.                   |
| Colors  | `info`: light blue, `success`: green, `warning`: orange, `error`: red, taken from the theme.            | `info`: system blue, `success`: green, `warning`: orange, `error`: red.                            |
| Text    | `16` px medium title, `14` px message.                                                                  | `15` px title, `13` px secondary label message, system font.                                       |
| Actions | Right-aligned text buttons (`40` px high pills) in the type color with a ripple on Android.             | Plain blue bold text, left-aligned, dimmed to `0.3` opacity while pressed and `0.4` when disabled. |
| Dismiss | `✕` glyph.                                                                                              | Small round `22` px button on the iOS fill color.                                                  |

## Examples

### Dismissible banner with actions

```tsx
<Banner
  type="error"
  title="Payment failed"
  message="Your card was declined."
  actions={[{ label: 'Update card', onPress: openCard }, { label: 'Later' }]}
  onClose={() => console.log('closed')}
/>
```

### Controlled visibility

```tsx
const [visible, setVisible] = useState(true);

<Banner visible={visible} type="success" message="Your changes were saved." onClose={() => setVisible(false)} />;
```

### Custom icon and iOS design

```tsx
<Banner
  design="ios"
  type="info"
  title="New software update"
  message="Version 2.0 is ready to install."
  icon={theme => <UpdateIcon color={theme.primary[500]} />}
  actions={[{ label: 'Install now', onPress: install }, { label: 'Remind me later' }]}
/>
```

## Notes

- The container has `accessibilityRole="alert"` and a polite live region, the dismiss button is labelled `Dismiss`.
- On exit the banner fades out and slides up before it is unmounted, so a hidden banner does not take any space.
- The icon is tinted by `type`; a custom `icon` is rendered as is.
