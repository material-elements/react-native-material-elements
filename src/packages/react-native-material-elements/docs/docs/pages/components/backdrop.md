# Backdrop

The `Backdrop` component dims the whole screen and centers a loader (or any content you provide) above it. Use it to block interaction while a screen-level operation is in progress.

## Import

```tsx
import { Backdrop } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { Backdrop, Button } from 'react-native-material-elements';

export const Example: React.FC = () => {
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Button label="Load" onPress={() => setLoading(true)} />
      <Backdrop visible={loading} onClose={() => setLoading(false)} />
    </>
  );
};
```

## Props

`Backdrop` is built on [Portal](/components/portal), so it also accepts every React Native `Modal` prop (for example `onRequestClose`) and the Portal props `origin`.

| Property                       | Type                                  | Default                                             | Description                                                                                                   |
| ------------------------------ | ------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `visible?`                     | `boolean`                             | -                                                   | Whether the backdrop is visible.                                                                              |
| `onClose?`                     | `() => void`                          | -                                                   | Called when the dimmed area is pressed.                                                                       |
| `children?`                    | `ReactNode`                           | [ActivityIndicator](/components/activity-indicator) | Content centered above the dim. When omitted a large activity indicator is rendered.                          |
| `animationType?`               | `'none' \| 'slide' \| 'fade'`         | `'fade'`                                            | Animation of the modal.                                                                                       |
| `modalContainerProps?`         | `Omit<ModalContainerProps, 'origin'>` | -                                                   | Props for the full screen container. Its `style` is merged with the centering styles.                         |
| `childWrapperContainerStyles?` | `StyleProp<ViewStyle>`                | -                                                   | Styles of the view wrapping the children.                                                                     |
| `activityIndicatorTestId?`     | `string`                              | -                                                   | `testID` of the default activity indicator.                                                                   |
| `activityIndicatorProps?`      | `ActivityIndicatorProps`              | -                                                   | Props of the default activity indicator (React Native `ActivityIndicator` props), applied after the defaults. |
| `design?`                      | `'material' \| 'ios'`                 | ThemeProvider `design`, then `'material'`           | Visual design of the backdrop, see [Design: Material vs iOS](#design-material-vs-ios).                        |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the `Backdrop` always wins.

In the `ios` design:

- The dim is the iOS system overlay: `rgba(0,0,0,0.4)` in light mode and `rgba(0,0,0,0.6)` in dark mode, instead of the Material `rgba(0,0,0,0.5)`.
- The default loader is a white [ActivityIndicator](/components/activity-indicator) in the `ios` design (the 12-spoke iOS spinner). Props in `activityIndicatorProps` still override it.
- Custom `children` are rendered as they are.

## Examples

### Custom content

```tsx
<Backdrop visible={visible} onClose={close} childWrapperContainerStyles={{ padding: 24 }}>
  <Text>Please wait...</Text>
</Backdrop>
```

### Customized loader

```tsx
<Backdrop visible={visible} activityIndicatorProps={{ size: 'small', color: 'white' }} activityIndicatorTestId="loader" />
```

### iOS design

```tsx
<Backdrop design="ios" visible={visible} />
```

### iOS design for the whole app

```tsx
<ThemeProvider design="ios">
  <Backdrop visible={visible} />
</ThemeProvider>
```
