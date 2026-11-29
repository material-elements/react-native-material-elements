# Grid

The `Grid` component is a 12 column layout system. Mark a `Grid` as a `container`, put `item` grids with a `size` inside it and the items wrap onto new rows with the spacing you choose. `FlatGrid` is a virtualized grid for long lists of data.

## Import

```tsx
import { Grid, FlatGrid } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Grid, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Grid container spacing={10}>
      <Grid item size={6}>
        <Text>Left</Text>
      </Grid>
      <Grid item size={6}>
        <Text>Right</Text>
      </Grid>
    </Grid>
  );
};
```

## Props

### Grid

`Grid` is built on [Box](/components/box), so it accepts every `Box` prop (`sx`, `style`, `animatedView`, `children`, `View` props, flat style props) and a `ref` to the underlying `View`. A `Grid` that is neither a `container` nor an `item` logs a warning and renders nothing.

| Property                   | Type                         | Default                                   | Description                                                                                  |
| -------------------------- | ---------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- |
| `container`                | `boolean`                    | `undefined`                               | Makes the grid a container: a wrapping row that lays out its `item` children.                |
| `item`                     | `boolean`                    | `undefined`                               | Makes the grid an item of a container. Takes precedence when `container` is also set.        |
| `size`                     | `1` to `12`                  | `1`                                       | Number of columns of the 12 column grid an item takes, for example `6` is half of the width. |
| `width`                    | `DimensionValue`             | `'100%'`                                  | Width of the container.                                                                      |
| `spacing`                  | `number`                     | `0`                                       | Spacing between items, in pixels. Used for columns and rows unless overridden.               |
| `columnSpacing`            | `number`                     | `0`                                       | Spacing between columns. Used instead of `spacing` for the horizontal gap.                   |
| `rowSpacing`               | `number`                     | `0`                                       | Spacing between rows. Used instead of `spacing` for the vertical gap.                        |
| `leftSpacing`              | `DimensionValue`             | `0`                                       | Spacing on the left of an item. Set automatically by the container, pass it to override.     |
| `rightSpacing`             | `DimensionValue`             | `0`                                       | Spacing on the right of an item.                                                             |
| `topSpacing`               | `DimensionValue`             | `0`                                       | Spacing above an item.                                                                       |
| `bottomSpacing`            | `DimensionValue`             | `0`                                       | Spacing below an item.                                                                       |
| `gridInnerContainerStyles` | `StyleProp<ViewStyle>`       | `undefined`                               | Styles of the inner container that wraps the content of an item.                             |
| `sx`                       | [Styles](/utils/base-styles) | `undefined`                               | Additional styles using the `BaseStyles` type.                                               |
| `style`                    | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles of the grid.                                                                   |
| `design`                   | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Accepted for API consistency. See [Design: Material vs iOS](#design-material-vs-ios).        |

### FlatGrid

`FlatGrid` renders a `FlatList` with several columns. It accepts every `FlatList` prop except `renderItem`, which is redefined below. Items are square (`aspectRatio: 1`) and each takes `100 / numColumns` percent of the width. The scroll indicator is hidden and the `keyExtractor` is the item index unless you pass one.

| Property     | Type                  | Default                                   | Description                                                          |
| ------------ | --------------------- | ----------------------------------------- | -------------------------------------------------------------------- |
| `data`       | `T[]`                 | **required**                              | Items of the grid.                                                   |
| `renderItem` | `ListRenderItem<T>`   | **required**                              | Renders an item. It is wrapped in a square cell.                     |
| `numColumns` | `number`              | `2`                                       | Number of columns.                                                   |
| `spacing`    | `number`              | `0`                                       | Padding of every cell.                                               |
| `design`     | `'material' \| 'ios'` | ThemeProvider `design`, else `'material'` | Accepted for API consistency. It is not forwarded to the `FlatList`. |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

`Grid` and `FlatGrid` are purely structural layout components, so they look and behave the same in both designs. They accept the `design` prop so it can be spread uniformly across components, it is not forwarded to the native view, and the content you place in the grid ([Card](/components/card), [Image](/components/image), [Button](/components/button), ...) follows its own design.

## Examples

### Responsive columns

```tsx
<Grid container spacing={8}>
  <Grid item size={12}>
    <Text>Full width</Text>
  </Grid>
  <Grid item size={4}>
    <Text>One third</Text>
  </Grid>
  <Grid item size={8}>
    <Text>Two thirds</Text>
  </Grid>
</Grid>
```

### Different column and row spacing

```tsx
<Grid container columnSpacing={16} rowSpacing={8}>
  {[1, 2, 3, 4].map(n => (
    <Grid item size={6} key={n} gridInnerContainerStyles={{ padding: 8, backgroundColor: '#eee' }}>
      <Text>{`Item ${n}`}</Text>
    </Grid>
  ))}
</Grid>
```

### FlatGrid

```tsx
import React from 'react';
import { FlatGrid, Image } from 'react-native-material-elements';

const photos = ['https://example.com/1.jpg', 'https://example.com/2.jpg', 'https://example.com/3.jpg'];

export const Photos: React.FC = () => (
  <FlatGrid data={photos} numColumns={3} spacing={2} renderItem={({ item }) => <Image source={{ uri: item }} expandToFill />} />
);
```

### iOS cards in a grid

```tsx
<ThemeProvider design="ios">
  <Grid container spacing={12}>
    <Grid item size={6}>
      <Card>
        <CardContent>
          <Text>Rounded iOS card</Text>
        </CardContent>
      </Card>
    </Grid>
    <Grid item size={6}>
      <Card design="material">
        <CardContent>
          <Text>Material card</Text>
        </CardContent>
      </Card>
    </Grid>
  </Grid>
</ThemeProvider>
```
