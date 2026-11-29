# Image

The `Image` component displays a picture and extends the React Native `Image` with a size shortcut, a set of corner radius variations and the `sx` styles. `ImageList` and `ImageListItem` lay out many images in a wrapping grid, and [Avatar](/components/avatar) and `CardMedia` are built on top of it.

## Import

```tsx
import { Image, ImageList, ImageListItem } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Image } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return <Image source={{ uri: 'your-image-source' }} size={120} variation="rounded-sm" />;
};
```

## Props

### Image

`Image` accepts all the props of the React Native `Image` component (`source`, `resizeMode`, `onLoad`, `testID`, ...), flat style props such as `opacity`, and a `ref` to the underlying image.

| Property       | Type                                                                                    | Default                                   | Description                                                                                  |
| -------------- | --------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- |
| `size`         | `DimensionValue`                                                                        | `undefined`                               | Sets both the width and the height of the image. Takes precedence over `width` and `height`. |
| `width`        | `DimensionValue`                                                                        | `undefined`                               | Width of the image.                                                                          |
| `height`       | `DimensionValue`                                                                        | `undefined`                               | Height of the image.                                                                         |
| `variation`    | `'square' \| 'rounded' \| 'rounded-sm' \| 'rounded-md' \| 'rounded-lg' \| 'rounded-xl'` | `undefined`                               | Corner radius of the image: `0`, `100`, `20`, `30`, `40` and `60` respectively.              |
| `expandToFill` | `boolean`                                                                               | `false`                                   | Makes the image fill its parent (`absoluteFill`) and ignores `size`, `width` and `height`.   |
| `sx`           | [Styles](/utils/base-styles)                                                            | `undefined`                               | Additional styles using the `BaseStyles` type.                                               |
| `style`        | `StyleProp<ImageStyle>`                                                                 | `undefined`                               | Custom styles, applied last.                                                                 |
| `design`       | `'material' \| 'ios'`                                                                   | ThemeProvider `design`, else `'material'` | Visual language of the image. See [Design: Material vs iOS](#design-material-vs-ios).        |

### ImageList

`ImageList` is a `ScrollView` whose content container is a wrapping row. It accepts every `ScrollView` prop (`style`, `contentContainerStyle`, `onScroll`, ...) and a `ref` to the `ScrollView`, plus:

| Property | Type                  | Default                                   | Description                                                                                                   |
| -------- | --------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `design` | `'material' \| 'ios'` | ThemeProvider `design`, else `'material'` | Accepted for API consistency. The list is purely structural, so it has no visual effect and is not forwarded. |

### ImageListItem

`ImageListItem` is one cell of an `ImageList`. It accepts every `View` prop, flat style props and a `ref`.

| Property                     | Type                         | Default                                   | Description                                                                                                                  |
| ---------------------------- | ---------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `index`                      | `number`                     | **required**                              | Position of the item in the list. It is used to remove the outer horizontal spacing of the first and last item of every row. |
| `items`                      | `number`                     | `2`                                       | Number of items per row. Each item takes `100 / items` percent of the width. A negative value throws an error.               |
| `itemSpace`                  | `number`                     | `1`                                       | Horizontal spacing between the items of a row.                                                                               |
| `itemBottomSpace`            | `number`                     | `2`                                       | Vertical spacing below each item.                                                                                            |
| `listWrapperContainerStyles` | `ViewStyle`                  | `undefined`                               | Styles of the wrapper around the children.                                                                                   |
| `listWrapperTestId`          | `string`                     | `undefined`                               | `testID` of the wrapper around the children.                                                                                 |
| `sx`                         | [Styles](/utils/base-styles) | `undefined`                               | Additional styles using the `BaseStyles` type.                                                                               |
| `style`                      | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles of the item.                                                                                                   |
| `design`                     | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Visual language of the item. See [Design: Material vs iOS](#design-material-vs-ios).                                         |
| `children`                   | `ReactNode`                  | `undefined`                               | Content of the item, usually an `Image`.                                                                                     |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design, on every platform (including Android):

- **Image** has rounded corners with a radius of `10` by default (the material image is square). An explicit `variation` still wins, for example `variation="square"` removes the rounding. `sx`, `style` and flat style props are applied on top of the iOS default.
- **ImageListItem** clips its content in a wrapper with a continuous corner radius of `10`, so the images of a grid get rounded corners.
- **ImageList** has no visual change.
- `CardMedia` and [Avatar](/components/avatar) are built on `Image` and follow the same design.

## Examples

### Image variations

```tsx
<Image source={{ uri: 'your-image-source' }} size={80} variation="square" />
<Image source={{ uri: 'your-image-source' }} size={80} variation="rounded-md" />
<Image source={{ uri: 'your-image-source' }} width={160} height={90} sx={{ o: 0.9 }} />
```

### Image list

```tsx
import React from 'react';
import { Image, ImageList, ImageListItem } from 'react-native-material-elements';

const itemData = [{ img: 'https://example.com/photo-1.jpg' }, { img: 'https://example.com/photo-2.jpg' }];

export const Gallery: React.FC = () => {
  return (
    <ImageList style={{ width: '100%' }}>
      {itemData.map((item, index) => (
        <ImageListItem key={item.img} index={index} items={2} itemSpace={4} itemBottomSpace={4}>
          <Image source={{ uri: item.img }} sx={{ w: '100%' }} height={140} />
        </ImageListItem>
      ))}
    </ImageList>
  );
};
```

### Fill a container

```tsx
<Box sx={{ w: 200, h: 120 }}>
  <Image source={{ uri: 'your-image-source' }} expandToFill />
</Box>
```

### iOS rounded images

```tsx
<ThemeProvider design="ios">
  <ImageList>
    <ImageListItem index={0}>
      <Image source={{ uri: 'your-image-source' }} sx={{ w: '100%' }} height={140} />
    </ImageListItem>
    <ImageListItem index={1}>
      <Image source={{ uri: 'your-image-source' }} sx={{ w: '100%' }} height={140} design="material" />
    </ImageListItem>
  </ImageList>
</ThemeProvider>
```
