# Breadcrumbs

The `Breadcrumbs` component shows the path to the current page as a row of links. The last item is the current page: it is not pressable and is announced as selected. A long path collapses into an expandable `…`, and a row that is wider than the screen scrolls horizontally.

## Import

```tsx
import { Breadcrumbs } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Breadcrumbs } from 'react-native-material-elements';

export const Example = () => (
  <Breadcrumbs
    items={[
      { label: 'Home', onPress: () => navigation.navigate('Home') },
      { label: 'Library', onPress: () => navigation.navigate('Library') },
      { label: 'Data' },
    ]}
  />
);
```

## Props

`Breadcrumbs` accepts the props of a `ScrollView` except `horizontal`, `style` and `children`. The `ref` points to the scroll view.

| Property                 | Type                             | Default                       | Description                                                                                                                                                  |
| ------------------------ | -------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `items`                  | `BreadcrumbItem[]`               | -                             | The path from the root to the current page (the last item). See [BreadcrumbItem](#breadcrumbitem).                                                           |
| `separator?`             | `React.ReactNode`                | `'/'` (Material), `'›'` (iOS) | Node rendered between the items. A string is rendered with the separator text style.                                                                         |
| `maxItems?`              | `number`                         | `8`                           | Maximum number of items shown before the middle ones collapse into `…`. Paths with at most `maxItems` items are never collapsed.                             |
| `itemsBeforeCollapse?`   | `number`                         | `1`                           | Number of items shown before the `…`.                                                                                                                        |
| `itemsAfterCollapse?`    | `number`                         | `1`                           | Number of items shown after the `…`. Never lower than `1`, the current page is always visible.                                                               |
| `onExpand?`              | `() => void`                     | -                             | Called when the `…` is pressed and the hidden items are revealed.                                                                                            |
| `design?`                | `'material' \| 'ios'`            | `'material'`                  | Visual language. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                 |
| `style?`                 | `StyleProp<ViewStyle>`           | -                             | Styles of the horizontal scroll view.                                                                                                                        |
| `sx?`                    | [Styles](/utils/base-styles)     | -                             | Additional styles of the scroll view using the base styles.                                                                                                  |
| `contentContainerStyle?` | `StyleProp<ViewStyle>`           | -                             | Styles of the row that contains the items.                                                                                                                   |
| `labelStyle?`            | `StyleProp<TextStyle>`           | -                             | Styles of the text of every item (links, `…` and the current page).                                                                                          |
| `currentLabelStyle?`     | `StyleProp<TextStyle>`           | -                             | Styles of the text of the current page, applied after `labelStyle`.                                                                                          |
| `separatorStyle?`        | `StyleProp<TextStyle>`           | -                             | Styles of the separator text.                                                                                                                                |
| `onContentSizeChange?`   | `(w: number, h: number) => void` | -                             | Called when the content size changes. The row is scrolled to the end first so that the current page stays visible.                                           |
| `testID?`                | `string`                         | `'breadcrumbs-test-id'`       | `testID` of the scroll view. Items use `<testID>-item-<index>` (the index in `items`), separators `<testID>-separator-<n>` and the `…` `<testID>-collapsed`. |

### BreadcrumbItem

| Property   | Type             | Default                 | Description                                                                                        |
| ---------- | ---------------- | ----------------------- | -------------------------------------------------------------------------------------------------- |
| `label`    | `string`         | -                       | Text of the breadcrumb.                                                                            |
| `onPress?` | `() => void`     | -                       | Called when the breadcrumb is pressed. Ignored for the last item, items without it are plain text. |
| `icon?`    | `ThemedIconProp` | -                       | Icon rendered before the label: a node or a `(theme) => node` function.                            |
| `testID?`  | `string`         | `<testID>-item-<index>` | `testID` of the breadcrumb.                                                                        |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Part         | Material                                                                         | iOS                                                                                |
| ------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Links        | `14` px medium text in the theme primary color, a gray background while pressed. | Back-title style: system blue `17` px text, dimmed to `0.3` opacity while pressed. |
| Current page | `14` px semibold text in the theme text color.                                   | `17` px semibold label color.                                                      |
| Separator    | `/` in the theme gray.                                                           | A large light gray chevron `›`.                                                    |

## Examples

### Collapsing a long path

```tsx
<Breadcrumbs
  maxItems={4}
  itemsBeforeCollapse={1}
  itemsAfterCollapse={2}
  items={[
    { label: 'Home', onPress: goHome },
    { label: 'Documents', onPress: () => go(1) },
    { label: 'Projects', onPress: () => go(2) },
    { label: 'Design', onPress: () => go(3) },
    { label: 'Mobile', onPress: () => go(4) },
    { label: 'Specs' },
  ]}
/>
```

This renders `Home / … / Mobile / Specs`. Pressing `…` reveals every item.

### Icons and a custom separator

```tsx
<Breadcrumbs
  separator={<Text>→</Text>}
  items={[
    { label: 'Home', icon: <HomeIcon />, onPress: goHome },
    { label: 'Settings', icon: theme => <GearIcon color={theme.primary[500]} />, onPress: goSettings },
    { label: 'Profile' },
  ]}
/>
```

### iOS design

```tsx
<Breadcrumbs
  design="ios"
  items={[{ label: 'Settings', onPress: goBack }, { label: 'General', onPress: goGeneral }, { label: 'About' }]}
/>
```

## Notes

- Linked items have `accessibilityRole="link"` and `accessibilityState.selected: false`. The last item has `accessibilityState.selected: true`.
- The row scrolls to its end whenever its content changes, so the current page is always in view.
- With `maxItems` lower than the number of items but `itemsBeforeCollapse + itemsAfterCollapse` not smaller than the number of items, nothing is collapsed.
