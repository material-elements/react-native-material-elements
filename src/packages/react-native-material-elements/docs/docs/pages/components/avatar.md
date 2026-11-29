# Avatar

The `Avatar` component is a versatile component that displays an image with various styling options. It extends the properties of the React Native `Image` component and includes additional styling options for variations and size.

![Avatar Component](https://docs-assets.developer.apple.com/published/b38ef3054b1d61b2a8f936cd81814d10/components-image-view-intro~dark@2x.png)

Within an image view, you can stretch, scale, size to fit, or pin the image to a specific location. Image views are typically not interactive.

## Props

The `Avatar` component accepts all props from the React Native `Image` component, in addition to the following props:

| Property     | type                         | Description                                         | Usage                                                                                             |
| ------------ | ---------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `variation?` | String                       | Defines the shape of the image (default: `square`). | Options include `square`, `rounded`, `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`.      |
| `size?`      | Number                       | Size of the image.                                  | Specifies the dimensions of the image.                                                            |
| `sx?`        | [Styles](/utils/base-styles) | Custom styles for the image.                        | Allows for additional styling of the image.                                                       |
| `design?`    | `'material' \| 'ios'`        | Visual language of the avatar.                      | Defaults to the ThemeProvider `design`, else `'material'`. See [Design](#design-material-vs-ios). |

## Example

```tsx
import React from 'react';
import { Avatar } from 'react-native-material-elements';

export const Ex1: React.FC = () => {
  return <Avatar source={{ uri: 'your-image-source' }} sx={{ w: 100, h: 100, o: 0.9, bg: 'red', d: 'flex' }} />;
};
```

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design, on every platform (including Android), the avatar is a circle:

- The image gets a fully rounded radius (`999`) with `overflow: 'hidden'` and a gray placeholder fill (iOS `gray5`, adapts to dark mode) that shows while the image loads.
- The `variation` prop is ignored, because the circular radius is applied through `style`. Use `sx` or `style` (for example `sx={{ r: 8 }}`) to override the radius or any other iOS default. Flat style props such as `borderRadius` are overridden by the circle, use `sx` or `style` instead.
- `size`, `source` and the other `Image` props work as usual.

```tsx
<Avatar source={{ uri: 'your-image-source' }} size={48} design="ios" />

<ThemeProvider design="ios">
  <Avatar source={{ uri: 'your-image-source' }} size={48} />
  <Avatar source={{ uri: 'your-image-source' }} size={48} design="material" variation="rounded" />
</ThemeProvider>
```
