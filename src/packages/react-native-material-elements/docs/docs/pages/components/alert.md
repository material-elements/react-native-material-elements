# Alert

The `Alert` component is an inline banner that shows a short title and message, optionally with icons and an action. Use it to surface the result of an operation or an important notice inside a screen. For the system alert dialog see [AppAlert](/components/app-alert), for a modal dialog see [Dialog](/components/dialog).

## Import

```tsx
import { Alert } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Alert } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return <Alert variant="success" title="Profile updated" subTitle="Your changes have been saved." />;
};
```

## Props

`Alert` renders a [Box](/components/box), so it also accepts every `View` prop and the flat style props of the Box.

| Property                    | Type                                                                                               | Default                                   | Description                                                                                                      |
| --------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `title?`                    | `string`                                                                                           | -                                         | Main title text displayed in the alert.                                                                          |
| `titleStyles?`              | `TextStyle`                                                                                        | -                                         | Custom styles applied to the title text.                                                                         |
| `subTitle?`                 | `string`                                                                                           | -                                         | Optional subtitle or description displayed below the title.                                                      |
| `subTitleStyles?`           | `TextStyle`                                                                                        | -                                         | Custom styles applied to the subtitle text.                                                                      |
| `titleMixLength?`           | `number`                                                                                           | -                                         | Maximum length of the title and subtitle text, longer text is truncated.                                         |
| `variant?`                  | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | `'success'`                               | Color variant of the alert.                                                                                      |
| `variation?`                | `'filled' \| 'outlined' \| 'ghost'`                                                                | `'filled'`                                | `filled` uses a solid background, `outlined` a bordered alert and `ghost` a light background with a thin border. |
| `action?`                   | `ReactNode`                                                                                        | -                                         | Optional action element (for example a button) displayed inside the alert.                                       |
| `startIcon?`                | `ReactNode \| ((theme: Theme) => ReactNode)`                                                       | -                                         | Icon displayed at the start of the alert. A function receives the theme and returns the icon.                    |
| `startIconContainerStyles?` | `ViewStyle`                                                                                        | -                                         | Custom styles for the container wrapping the start icon.                                                         |
| `endIcon?`                  | `ReactNode \| ((theme: Theme) => ReactNode)`                                                       | -                                         | Icon displayed at the end of the alert. A function receives the theme and returns the icon.                      |
| `endIconContainerStyles?`   | `ViewStyle`                                                                                        | -                                         | Custom styles for the container wrapping the end icon.                                                           |
| `design?`                   | `'material' \| 'ios'`                                                                              | ThemeProvider `design`, then `'material'` | Visual design of the alert, see [Design: Material vs iOS](#design-material-vs-ios).                              |
| `sx?`                       | [Styles](/utils/base-styles)                                                                       | -                                         | Additional base styles applied to the container.                                                                 |
| `style?`                    | `StyleProp<ViewStyle>`                                                                             | -                                         | Custom styles for the container, applied after the default (material or iOS) styles.                             |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When it is omitted the alert uses the `design` set on the `ThemeProvider`, and falls back to `'material'`. A `design` prop on the component always wins over the `ThemeProvider` setting.

```tsx
<ThemeProvider design="ios">
  <Alert title="Heads up" /> {/* iOS */}
  <Alert design="material" title="Heads up" /> {/* Material, the prop wins */}
</ThemeProvider>
```

In the `ios` design the alert is rendered like a native `UIAlertController`, on every platform:

- A centered, `270` wide container with a `14` corner radius and the system elevated background (`#FFFFFF` in light mode, `#1C1C1E` in dark mode). `maxWidth` is `100%`.
- The title is centered, `17` points and semibold (`600`) in the system label color. The subtitle is centered, `13` points with an `18` line height.
- `startIcon` and `endIcon` are centered with the text.
- The `action` is placed in a full-width row below the content, separated by a hairline border and at least `44` high. When the action is a [Button](/components/button) it is rendered as a plain text button (`variation="text"`, bold label) and receives the `design`.
- `variant` and `variation` are ignored, the iOS alert has no tinted background.
- `style`, `sx`, `titleStyles` and `subTitleStyles` are still applied on top of the iOS defaults.

## Examples

### Variants

```tsx
<>
  <Alert variant="success" title="Saved" subTitle="Your changes have been saved." />
  <Alert variant="error" variation="outlined" title="Upload failed" />
  <Alert variant="warning" variation="ghost" title="Low storage" />
</>
```

### With icons and an action

```tsx
import { Alert, Button, Text } from 'react-native-material-elements';

<Alert
  variant="info"
  title="New version available"
  startIcon={theme => <Text color={theme.colors.gray[50]}>i</Text>}
  action={
    <Button variation="text" onPress={() => console.log('update')}>
      <Text>Update</Text>
    </Button>
  }
/>;
```

### iOS design

```tsx
<Alert
  design="ios"
  title="Delete photo?"
  subTitle="This photo will be removed from all your devices."
  action={<Button label="Delete" onPress={() => console.log('delete')} />}
/>
```

### iOS design for the whole app

```tsx
import { Alert, ThemeProvider } from 'react-native-material-elements';

export const App: React.FC = () => (
  <ThemeProvider design="ios">
    <Alert title="Welcome" subTitle="Every component now follows the iOS design." />
  </ThemeProvider>
);
```
