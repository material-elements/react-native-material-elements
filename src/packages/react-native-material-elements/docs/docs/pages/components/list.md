# List

The `List` component displays a vertical group of rows. Use it with `ListItem`, `ListItemIcon` and `ListItemText` to build settings screens, menus, inboxes and any other collection of tappable rows.

## Import

```tsx
import { List, ListItem, ListItemIcon, ListItemText } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { List, ListItem, ListItemText } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <List subheader="Inbox">
      <ListItem onPress={() => console.log('first')}>
        <ListItemText primary="Brunch this weekend?" secondary="Ali Connors" />
      </ListItem>
      <ListItem onPress={() => console.log('second')}>
        <ListItemText primary="Summer BBQ" secondary="to Scott, Alex, Jennifer" />
      </ListItem>
    </List>
  );
};
```

## Props

### List

`List` renders a `View`, so it accepts every React Native `View` prop and a `ref` to the underlying `View`. It also accepts flat style props such as `flex` directly on the component.

| Property                   | Type                          | Default                                   | Description                                                                                                    |
| -------------------------- | ----------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `sx`                       | [Styles](/utils/base-styles)  | `undefined`                               | Additional styles for the list using the `BaseStyles` type.                                                    |
| `style`                    | `StyleProp<ViewStyle>`        | `undefined`                               | Custom styles for the list container.                                                                          |
| `subheader`                | `string \| number`            | `undefined`                               | Subheader rendered above the rows.                                                                             |
| `subheaderProps`           | `Omit<TextProps, 'children'>` | `undefined`                               | Props for the subheader [Text](/components/text). It is rendered with `variation="h4"` unless you override it. |
| `subheaderContainerStyles` | `ViewStyle`                   | `undefined`                               | Styles for the container of the subheader.                                                                     |
| `subHeaderContainerTestId` | `string`                      | `undefined`                               | `testID` of the subheader container.                                                                           |
| `disablePadding`           | `boolean`                     | `undefined` (padding enabled)             | Removes the vertical padding (`3`) of the list. Falls back to the `listProps` theme config.                    |
| `design`                   | `'material' \| 'ios'`         | ThemeProvider `design`, else `'material'` | Visual language of the list. See [Design: Material vs iOS](#design-material-vs-ios).                           |
| `children`                 | `ReactNode`                   | `undefined`                               | The rows of the list.                                                                                          |

### ListItem

`ListItem` is a pressable row built on `BaseButton`, so it accepts a `ref` and the `TouchableWithoutFeedback` props (`onPress`, `onLongPress`, `disabled`, `testID`, ...). The `style` prop and flat style props are applied to the pressable content, `listContainerStyles` to the outer container.

| Property                        | Type                             | Default                                   | Description                                                                                                      |
| ------------------------------- | -------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `style`                         | `StyleProp<ViewStyle>`           | `undefined`                               | Styles of the pressable content of the row.                                                                      |
| `listContainerStyles`           | `ViewStyle`                      | `undefined`                               | Styles of the container of the row.                                                                              |
| `listItemContainerTestId`       | `string`                         | `undefined`                               | `testID` of the row container.                                                                                   |
| `startAdornment`                | `ThemedIconProp`                 | `undefined`                               | Element (or function `(theme) => ReactNode`) displayed at the start of the row.                                  |
| `startAdornmentContainerStyles` | `ViewStyle`                      | `undefined`                               | Styles of the start adornment container.                                                                         |
| `endAdornment`                  | `ThemedIconProp`                 | `undefined`                               | Element (or function `(theme) => ReactNode`) displayed at the end of the row, for example a chevron or a switch. |
| `endAdornmentContainerStyles`   | `ViewStyle`                      | `undefined`                               | Styles of the end adornment container.                                                                           |
| `selected`                      | `boolean`                        | `undefined`                               | Applies the selected background.                                                                                 |
| `selectedColor`                 | `ColorValue`                     | `undefined`                               | Background color of a selected row.                                                                              |
| `actionType`                    | `'root' \| 'list'`               | `'list'`                                  | Whether the pressable area wraps only the content (`list`) or the whole row including the adornments (`root`).   |
| `disableBottomSpacing`          | `boolean`                        | `false`                                   | Removes the space below the row.                                                                                 |
| `overrideRootBottomSpacing`     | `boolean`                        | `false`                                   | Makes `disableBottomSpacing` win over the `listItemProps` theme config.                                          |
| `bottomSpacingType`             | `'small' \| 'medium' \| 'large'` | `'medium'`                                | Size of the space below the row (`4`, `8` or `15`).                                                              |
| `showOutline`                   | `boolean`                        | `false`                                   | Shows a border around the row.                                                                                   |
| `outlineWidth`                  | `number`                         | `0.5`                                     | Width of the outline.                                                                                            |
| `outlineColor`                  | `ColorValue`                     | `undefined`                               | Color of the outline.                                                                                            |
| `showDefaultBg`                 | `boolean`                        | `false`                                   | Shows the default background color of the row.                                                                   |
| `softRadius`                    | `boolean`                        | `false`                                   | Rounds the corners of the row.                                                                                   |
| `disableRipple`                 | `boolean`                        | `undefined`                               | Disables the ripple effect.                                                                                      |
| `rippleProps`                   | `RippleProps`                    | `undefined`                               | Props for the ripple effect.                                                                                     |
| `disableScaleAnimation`         | `boolean`                        | `false`                                   | Disables the scale animation on press.                                                                           |
| `design`                        | `'material' \| 'ios'`            | ThemeProvider `design`, else `'material'` | Visual language of the row. See [Design: Material vs iOS](#design-material-vs-ios).                              |

### ListItemIcon

`ListItemIcon` is a [Box](/components/box) that holds an icon or an [Avatar](/components/avatar) at the start of a row. It accepts every `Box` prop (`sx`, `style`, `children`, ...) and `design`.

### ListItemText

`ListItemText` renders the primary and secondary text of a row. It accepts every `View` prop, flat style props and a `ref`.

| Property               | Type                           | Default                                   | Description                                                                          |
| ---------------------- | ------------------------------ | ----------------------------------------- | ------------------------------------------------------------------------------------ |
| `primary`              | `string`                       | `undefined`                               | Primary text, rendered with `Text` `variation="h3"`.                                 |
| `primaryLabelStyles`   | `TextStyle`                    | `undefined`                               | Styles of the primary text.                                                          |
| `primaryLabelProps`    | `Omit<TextProps, 'children'>`  | `undefined`                               | Props of the primary text.                                                           |
| `secondary`            | `string`                       | `undefined`                               | Secondary text, rendered with `Text` `variation="h5"`.                               |
| `secondaryLabelStyles` | `TextStyle`                    | `undefined`                               | Styles of the secondary text.                                                        |
| `secondaryLabelProps`  | `Omit<TextProps, 'children'>`  | `undefined`                               | Props of the secondary text.                                                         |
| `alignItems`           | `'start' \| 'middle' \| 'end'` | `'start'`                                 | Horizontal alignment of the texts.                                                   |
| `disablePadding`       | `boolean`                      | `undefined`                               | Removes the padding of the text container.                                           |
| `disableLeftPadding`   | `boolean`                      | `false`                                   | Removes only the left padding of the text container.                                 |
| `sx`                   | [Styles](/utils/base-styles)   | `undefined`                               | Additional styles.                                                                   |
| `style`                | `StyleProp<ViewStyle>`         | `undefined`                               | Styles of the text container.                                                        |
| `design`               | `'material' \| 'ios'`          | ThemeProvider `design`, else `'material'` | Visual language of the text. See [Design: Material vs iOS](#design-material-vs-ios). |
| `children`             | `ReactNode`                    | `undefined`                               | Extra content rendered below the texts.                                              |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design, on every platform (including Android), the list is an **inset grouped `UITableView`**:

- **List** renders the rows inside a rounded section (`borderRadius` 10, clipped) filled with the iOS elevated background color (white in light mode, `#1C1C1E` in dark mode). A hairline separator inset by `16` is drawn between the rows (not after the last one). The `subheader` is rendered above the section as an uppercase footnote (13pt) in the iOS secondary label color.
- **ListItem** is a row with a minimum height of `44` and `16` of leading padding, without the space below the row. There is no ripple and no scale animation. While pressed the row is highlighted in gray, a `selected` row gets a gray background (or `selectedColor`) and a `disabled` row is dimmed to `0.4` opacity. The whole row is tappable. The end adornment sits tight to the trailing edge, which fits a chevron or a [Switch](/components/switch).
- **ListItemText** uses the iOS body style (17pt, label color) for `primary` and the subhead style (15pt, secondary label color) for `secondary`, without the Material left padding.
- **ListItemIcon** only keeps a trailing space of `12`.
- `showDefaultBg` uses the iOS elevated background, `showOutline` uses the iOS separator color, `softRadius` uses a radius of `10`.
- `disableRipple`, `bottomSpacingType`, `disableBottomSpacing`, `overrideRootBottomSpacing` and `disablePadding` have no effect: iOS rows are never spaced and the section has no vertical padding.
- Your `sx`, `style`, `primaryLabelStyles`, the `listProps` / `listItemProps` theme config and flat style props are still applied on top of the iOS defaults.

Since the separators are drawn by `List`, put the rows directly inside it (null children are skipped).

## Theming

Use the `listProps` and `listItemProps` keys of the ThemeProvider `components` prop.

| Key             | Supported options                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `listProps`     | `style`, `subheaderContainerStyles`, `disablePadding`                                                                                                   |
| `listItemProps` | `style`, `listContainerStyles`, `startAdornmentContainerStyles`, `endAdornmentContainerStyles`, `selectedColor`, `disableBottomSpacing`, `outlineColor` |

```tsx
<ThemeProvider
  components={{
    listProps: { disablePadding: true },
    listItemProps: { disableBottomSpacing: true, selectedColor: '#e0e0e0' },
  }}>
  <App />
</ThemeProvider>
```

## Examples

### List with icons and dividers

```tsx
import React from 'react';
import { Avatar, Divider, List, ListItem, ListItemIcon, ListItemText } from 'react-native-material-elements';

export const Inbox: React.FC = () => {
  return (
    <List subheader="Inbox">
      <ListItem onPress={() => console.log('first')}>
        <ListItemIcon>
          <Avatar source={{ uri: 'your-image-url' }} size={30} variation="rounded" />
        </ListItemIcon>
        <ListItemText primary="Brunch this weekend?" secondary="Ali Connors" />
      </ListItem>
      <Divider variant="middle" />
      <ListItem onPress={() => console.log('second')}>
        <ListItemIcon>
          <Avatar source={{ uri: 'your-image-url' }} size={30} variation="rounded" />
        </ListItemIcon>
        <ListItemText primary="Summer BBQ" secondary="to Scott, Alex, Jennifer" />
      </ListItem>
    </List>
  );
};
```

### Selected row

```tsx
const [selected, setSelected] = React.useState(0);

<List>
  {['Inbox', 'Drafts', 'Sent'].map((label, index) => (
    <ListItem key={label} selected={selected === index} onPress={() => setSelected(index)}>
      <ListItemText primary={label} />
    </ListItem>
  ))}
</List>;
```

### iOS inset grouped list

```tsx
<List design="ios" subheader="Settings" sx={{ mx: 16 }}>
  <ListItem onPress={() => console.log('wifi')} endAdornment={<Text>›</Text>}>
    <ListItemText primary="Wi-Fi" />
  </ListItem>
  <ListItem onPress={() => console.log('bluetooth')} endAdornment={<Text>›</Text>}>
    <ListItemText primary="Bluetooth" secondary="Off" />
  </ListItem>
  <ListItem disabled>
    <ListItemText primary="Cellular" />
  </ListItem>
</List>
```

### iOS design for the whole app

```tsx
import { List, ListItem, ListItemText, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <List subheader="Account">
      <ListItem onPress={() => {}}>
        <ListItemText primary="Profile" />
      </ListItem>
      <ListItem onPress={() => {}}>
        <ListItemText primary="Notifications" />
      </ListItem>
    </List>
  </ThemeProvider>
);
```
