# BackgroundFill

The `BackgroundFill` component renders content on top of a background image, with an optional dark overlay to keep the content readable. Use it for hero banners, headers and cards with a photo background.

## Import

```tsx
import { BackgroundFill } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { BackgroundFill, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <BackgroundFill image={{ source: { uri: 'your-image-source' } }} overlay style={{ height: 200 }}>
      <Text>On top of the image</Text>
    </BackgroundFill>
  );
};
```

## Props

`BackgroundFill` renders a `View`, so it accepts every React Native `View` prop and a `ref` to the root `View`. Use `style` for styling. The root is `100%` wide with a relative position. The children are rendered above the image and the overlay.

| Property                | Type                   | Default                                   | Description                                                                                                                                                   |
| ----------------------- | ---------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `image`                 | `ImageProps`           | `undefined`                               | Props of the React Native `Image` rendered behind the content. It is absolutely positioned and fills the container. Its `style` is merged after the defaults. |
| `overlay`               | `boolean`              | `undefined`                               | Shows a translucent black overlay (`rgba(0, 0, 0, .2)`) above the image and below the content.                                                                |
| `overlayStyle`          | `ViewStyle`            | `undefined`                               | Styles of the overlay, for example to change its color.                                                                                                       |
| `contentContainerStyle` | `ViewStyle`            | `undefined`                               | Styles of the view that wraps the children. It is only rendered when there are children.                                                                      |
| `style`                 | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the root container.                                                                                                                                 |
| `design`                | `'material' \| 'ios'`  | ThemeProvider `design`, else `'material'` | Accepted for API consistency. See [Design: Material vs iOS](#design-material-vs-ios).                                                                         |
| `children`              | `ReactNode`            | `undefined`                               | Content rendered above the image.                                                                                                                             |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

`BackgroundFill` is a purely structural component that does not set any Material colors, so it looks and behaves the same in both designs. The `design` prop is accepted so it can be spread uniformly across components and is not forwarded to the native view. The content you place inside follows its own design.

## Examples

### Image with an overlay

```tsx
<BackgroundFill
  image={{ source: { uri: 'your-image-source' }, resizeMode: 'cover' }}
  overlay
  overlayStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
  contentContainerStyle={{ padding: 16 }}
  style={{ height: 220, borderRadius: 12, overflow: 'hidden' }}>
  <Text>Title</Text>
</BackgroundFill>
```

### Solid color background

```tsx
<BackgroundFill style={{ height: 120, backgroundColor: '#1976d2' }}>
  <Text>No image</Text>
</BackgroundFill>
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <BackgroundFill
    image={{ source: { uri: 'your-image-source' } }}
    overlay
    style={{ height: 200, borderRadius: 14, overflow: 'hidden' }}>
    <Card>
      <CardContent>
        <Text>An iOS card above the image</Text>
      </CardContent>
    </Card>
  </BackgroundFill>
</ThemeProvider>
```
