# Pagination

The `Pagination` component displays a row of numbered page items so people can navigate through a paged list of content. Long ranges are collapsed with `···` separators: up to five pages are listed, together with the last (or first) page.

## Import

```tsx
import { Pagination } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Pagination } from 'react-native-material-elements';

export const Example = () => <Pagination count={10} onPageChange={(_, page) => console.log(page)} />;
```

## Props

`Pagination` renders a [`Box`](/components/box), so it also accepts the `Box` props (`sx`, `style`, flat style props, `ref`, …) except `color`.

| Property              | Type                                                   | Default     | Description                                                                                                        |
| --------------------- | ------------------------------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------ |
| `count`               | `number`                                               | `1`         | Total number of pages. Required.                                                                                   |
| `activeCount`         | `number`                                               | `1`         | The active page. The component keeps its own state and re-syncs it whenever this prop changes.                     |
| `onPageChange`        | `(event: GestureResponderEvent, page: number) => void` | -           | Called with the pressed page number.                                                                               |
| `color`               | `VariantTypes`                                         | `secondary` | Color of the active page: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`.    |
| `variant`             | `'outlined' \| 'text'`                                 | `text`      | `outlined` draws a border around every item.                                                                       |
| `itemShape`           | `'circular' \| 'rounded'`                              | `circular`  | Shape of the items. Falls back to the `itemShape` of the `paginationProps` theme config.                           |
| `disabled`            | `boolean`                                              | -           | Disables every item and reduces the opacity of the items and the dots.                                             |
| `paginationItemProps` | `PaginationItemProps`                                  | -           | Props passed to every item, see [PaginationItem](#paginationitem).                                                 |
| `renderItem`          | `ReactNode`                                            | -           | Custom element rendered for every page instead of the default item. It is wrapped in a `TouchableWithoutFeedback`. |
| `dotContainerProps`   | `Omit<BoxProps, 'children'>`                           | -           | Props of the box that wraps the `···` separators.                                                                  |
| `dotStyles`           | `StyleProp<TextStyle>`                                 | -           | Styles of the `···` separators.                                                                                    |
| `design`              | `'material' \| 'ios'`                                  | -           | Visual design. Defaults to the `design` of the `ThemeProvider`, then `'material'`.                                 |

### PaginationItem

`PaginationItem` is the default item rendered for every page. It is exported and can be used on its own, it is built on [`BaseButton`](/components/button#basebutton) so every `BaseButton` prop (`onPress`, `testID`, …) is also accepted. The default test id is `pagination-item-test-id`, suffixed with the page (`pagination-item-test-id-3`).

| Property                | Type                      | Default                   | Description                                                                          |
| ----------------------- | ------------------------- | ------------------------- | ------------------------------------------------------------------------------------ |
| `page`                  | `number \| string`        | -                         | The page rendered inside the item.                                                   |
| `active`                | `boolean`                 | -                         | Marks the item as the active page, the background color is animated.                 |
| `color`                 | `VariantTypes`            | -                         | Color of the active item.                                                            |
| `shape`                 | `'circular' \| 'rounded'` | `circular`                | Shape of the item.                                                                   |
| `variant`               | `'outlined' \| 'text'`    | `text`                    | Item variation.                                                                      |
| `disabled`              | `boolean`                 | -                         | Disables the item.                                                                   |
| `rippleBackgroundColor` | `ColorValue`              | `#fefefe2f`               | Color of the ripple (Material only).                                                 |
| `themeColorScheme`      | `VariationThemeConfig`    | -                         | Color overrides per `color` variant, normally supplied by the theme (Material only). |
| `testID`                | `string`                  | `pagination-item-test-id` | Test id prefix.                                                                      |
| `design`                | `'material' \| 'ios'`     | -                         | Visual design of the item.                                                           |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed, `Pagination` uses the `design` of the nearest `ThemeProvider` and falls back to `'material'`. A `design` prop on the component always wins over the `ThemeProvider`. `Pagination` passes its resolved design to every item, a `design` in `paginationItemProps` wins for that item.

In the iOS design the items look like iOS plain buttons on every platform:

- **Shape.** Items are at least 32 × 32 pt. `circular` items are capsules and `rounded` items have an 8 pt radius. With `variant="outlined"` the border is a 1 pt iOS separator color.
- **Colors.** `color` maps to the iOS system colors (`primary` and `secondary` → systemBlue, `success` → systemGreen, `error` → systemRed, `warning` → systemOrange, `info` → systemTeal, `gray` → systemGray, `lightGray` → systemGray5) and follows light and dark mode. The active page is filled with the tint and its number is white and semibold, the other pages use the tint as label color.
- **Typography.** Numbers use the system font at 17 pt. The `···` separators are system gray.
- **Press feedback.** No ripple and no scale animation, a pressed item fades to 30% opacity. A disabled pagination is shown at 40% opacity.
- **Ignored props.** `rippleBackgroundColor`, `themeColorScheme` and the ripple props have no effect.

## Theming

`Pagination` reads the `paginationProps` key of the `ThemeProvider` `components` config: `style`, `dotStyles`, `itemShape` and `colors` (color overrides per variant, Material only).

```tsx
<ThemeProvider components={{ paginationProps: { itemShape: 'rounded' } }}>
  <Pagination count={8} />
</ThemeProvider>
```

## Examples

### Controlled pagination

```tsx
import React, { useState } from 'react';
import { Pagination, Text } from 'react-native-material-elements';

export const Controlled = () => {
  const [page, setPage] = useState(1);

  return (
    <>
      <Text>Page {page}</Text>
      <Pagination count={20} activeCount={page} onPageChange={(_, nextPage) => setPage(nextPage)} />
    </>
  );
};
```

### Variants

```tsx
import React from 'react';
import { Pagination } from 'react-native-material-elements';

export const Variants = () => (
  <>
    <Pagination count={5} variant="outlined" />
    <Pagination count={5} color="error" itemShape="rounded" />
    <Pagination count={5} disabled />
  </>
);
```

### Custom items

```tsx
import React from 'react';
import { Pagination, Text } from 'react-native-material-elements';

export const Custom = () => <Pagination count={4} renderItem={<Text>•</Text>} />;
```

### iOS design

```tsx
import React from 'react';
import { Pagination, ThemeProvider } from 'react-native-material-elements';

export const IOSPagination = () => (
  <ThemeProvider design="ios">
    <Pagination count={10} activeCount={3} color="primary" />
    <Pagination count={10} design="material" />
  </ThemeProvider>
);
```
