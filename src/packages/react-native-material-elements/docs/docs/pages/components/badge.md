# Badge

The `Badge` component is a flexible component for displaying badges with various styles, variants, and positioning options. It extends the properties of the React Native `View` component and includes additional options for customization.

![Badge Component preview](https://docs-assets.developer.apple.com/published/96bbd9cca40c156991117a5222d7c5a1/components-label-intro~dark@2x.png)

Labels display text throughout the interface, in buttons, menu items, and views, helping people understand the current context and what they can do next.

The term label refers to uneditable text that can appear in various places. For example:

- Within a button, a label generally conveys what the button does, such as Edit, Cancel, or Send.
- Within many lists, a label can describe each item, often accompanied by a symbol or an image.
- Within a view, a label might provide additional context by introducing a control or describing a common action or task that people can perform in the view.

## Import

```tsx
import { Badge } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Badge, Box } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Badge badgeContent={4}>
      <Box sx={{ w: 40, h: 40, bg: 'gray', r: 8 }} />
    </Badge>
  );
};
```

## Props

The `Badge` component accepts all props from the React Native `View` component (they are applied to the badge itself) and the flat style props, in addition to the following props:

| Property                      | Type                                                                                               | Default                                    | Description                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `children?`                   | `ReactNode`                                                                                        | -                                          | The element the badge is attached to.                                                                                         |
| `badgeContent?`               | `string \| number`                                                                                 | -                                          | Content displayed inside the badge. The badge is hidden when the content is empty (`0` included).                             |
| `max?`                        | `number`                                                                                           | `100`                                      | Maximum value. A numeric content greater than or equal to `max` is displayed as `max - 1` followed by `+` (`99+` by default). |
| `shouldOverrideRootMaxValue?` | `boolean`                                                                                          | `false`                                    | Uses the `max` prop instead of the `max` of the theme config.                                                                 |
| `variation?`                  | `'primary' \| 'secondary' \| 'success' \| 'error' \| 'info' \| 'warning' \| 'gray' \| 'lightGray'` | `'secondary'`                              | Color variation of the badge. Ignored in the `ios` design unless you pass it explicitly.                                      |
| `variant?`                    | `'badge' \| 'dot'`                                                                                 | `'badge'`                                  | `badge` shows the content, `dot` shows a small dot without content.                                                           |
| `invisible?`                  | `boolean`                                                                                          | -                                          | Hides the badge with a scale animation.                                                                                       |
| `badgeAnimationDuration?`     | `number`                                                                                           | `100`                                      | Duration in milliseconds of the show and hide animation.                                                                      |
| `badgeContentStyle?`          | `TextStyle`                                                                                        | -                                          | Styles of the badge text.                                                                                                     |
| `anchorOrigin?`               | `{ vertical: 'top' \| 'bottom'; horizontal: 'left' \| 'right' }`                                   | `{ vertical: 'top', horizontal: 'right' }` | Corner of the children the badge is attached to.                                                                              |
| `shouldOverrideRootAnchor?`   | `boolean`                                                                                          | `false`                                    | Uses the `anchorOrigin` prop instead of the `anchorOrigin` of the theme config.                                               |
| `overlap?`                    | `'circular' \| 'rectangular'`                                                                      | `'rectangular'`                            | Shape of the wrapped element the badge overlaps (it sets the border radius of the children wrapper).                          |
| `badgeContainerProps?`        | `BadgeContainerProps` (`overlap` and [Box](/components/box) props)                                 | -                                          | Props of the wrapper around the children.                                                                                     |
| `containerStyles?`            | `ViewStyle`                                                                                        | -                                          | Styles of the root container.                                                                                                 |
| `overrideRootConfig?`         | `boolean`                                                                                          | `false`                                    | Ignores the theme config and uses the `max`, `anchorOrigin` and `badgeAnimationDuration` props.                               |
| `design?`                     | `'material' \| 'ios'`                                                                              | ThemeProvider `design`, then `'material'`  | Visual design of the badge, see [Design: Material vs iOS](#design-material-vs-ios).                                           |
| `style?`                      | `StyleProp<ViewStyle>`                                                                             | -                                          | Styles of the badge, applied after the default (material or iOS) styles and the theme config `style`.                         |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `design` set on the `ThemeProvider` is used, then `'material'`. A `design` prop on the component always wins.

In the `ios` design the badge is the red system badge pill, on every platform:

- The fill is the system red (`#FF3B30` in light mode, `#FF453A` in dark mode) instead of the `secondary` color. A `variation` you pass explicitly (or a theme config color for it) still takes precedence.
- The pill is at least `18` x `18` with fully rounded ends and `5` horizontal padding. The `dot` variant is a `10` x `10` circle.
- The text is white, `13` points and semibold.
- Placement (`anchorOrigin`), `max`, the scale animation and the theme config are unchanged. `style`, `badgeContentStyle` and flat style props are applied on top of the iOS defaults.

## Theming

The `badgeProps` key of the `ThemeProvider` `components` prop sets defaults for every badge:

| Key                      | Type                                                    | Description                                                                                 |
| ------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `max`                    | `number`                                                | Default `max` (see `shouldOverrideRootMaxValue`).                                           |
| `badgeAnimationDuration` | `number`                                                | Declared in the theme config type, but the prop default (`100`) currently takes precedence. |
| `anchorOrigin`           | `AnchorOrigin`                                          | Default anchor (see `shouldOverrideRootAnchor`).                                            |
| `style`                  | `StyleProp<ViewStyle>`                                  | Styles applied to every badge.                                                              |
| `colors`                 | `Partial<Record<VariantTypes, { color?: ColorValue }>>` | Color of each `variation`.                                                                  |

```tsx
<ThemeProvider components={{ badgeProps: { max: 10, colors: { error: { color: '#d32f2f' } } } }}>
  <App />
</ThemeProvider>
```

## Examples

```tsx
import React from 'react';
import { Badge, Box, useTheme } from 'react-native-material-elements';

export const Ex1: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Box sx={{ f: 1, d: 'flex', items: 'center', content: 'center' }}>
      <Badge badgeContent={100}>
        <Box sx={{ w: 200, h: 50, bg: theme.colors.gray[400], r: 10 }} />
      </Badge>
    </Box>
  );
};
```

### Dot, position and variation

```tsx
<>
  <Badge variant="dot" variation="success" badgeContent={1}>
    <Box sx={{ w: 40, h: 40, bg: 'gray', r: 20 }} />
  </Badge>
  <Badge badgeContent="New" variation="info" anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }} overlap="circular">
    <Box sx={{ w: 40, h: 40, bg: 'gray', r: 20 }} />
  </Badge>
</>
```

### Hiding the badge

```tsx
const [count, setCount] = useState(3);

<Badge badgeContent={count} invisible={count === 0} max={10}>
  <Box sx={{ w: 40, h: 40, bg: 'gray', r: 8 }} />
</Badge>;
```

### iOS design

```tsx
<ThemeProvider design="ios">
  <Badge badgeContent={7}>
    <Box sx={{ w: 40, h: 40, bg: 'gray', r: 8 }} />
  </Badge>
  <Badge design="material" badgeContent={7}>
    <Box sx={{ w: 40, h: 40, bg: 'gray', r: 8 }} />
  </Badge>
</ThemeProvider>
```
