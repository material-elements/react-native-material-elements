# AppBar

The `AppBar` component is a top bar for a screen. It lays out its children (usually `AppBarItem` elements such as a back or a menu button) in a row and can show a title. Use it as the header of a screen when you want a bar that follows the Material or the iOS design.

`AppBarItem` is a small container for one action of the bar and is documented in its own section below.

## Import

```tsx
import { AppBar, AppBarItem } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { AppBar, AppBarItem, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <AppBar title="Inbox">
      <AppBarItem>
        <Text>Menu</Text>
      </AppBarItem>
    </AppBar>
  );
};
```

## Props

### AppBar

`AppBar` renders a [Box](/components/box), so it also accepts every `View` prop, `sx` and the flat style props.

| Property    | Type                         | Default                                   | Description                                                                                                                                                                                   |
| ----------- | ---------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title?`    | `ReactNode`                  | -                                         | Title of the bar. A string is rendered as text (centered in the `ios` design, `20` points and medium weight, filling the row, in the `material` design). Any other node is rendered as it is. |
| `children?` | `ReactNode`                  | -                                         | Content of the bar, usually `AppBarItem` elements.                                                                                                                                            |
| `design?`   | `'material' \| 'ios'`        | ThemeProvider `design`, then `'material'` | Visual design of the bar, see [Design: Material vs iOS](#design-material-vs-ios).                                                                                                             |
| `sx?`       | [Styles](/utils/base-styles) | -                                         | Additional base styles of the bar.                                                                                                                                                            |
| `style?`    | `StyleProp<ViewStyle>`       | -                                         | Custom styles of the bar, applied after the default (material or iOS) styles.                                                                                                                 |

The material bar is a full width row (`paddingVertical` `6`, `paddingHorizontal` `8`) without a background, give it one with `style`, `sx` or the flat style props.

### AppBarItem

`AppBarItem` renders a [Box](/components/box), so it also accepts every `View` prop, `sx` and `style`. It has a padding of `4`.

| Property  | Type                  | Default                                           | Description                |
| --------- | --------------------- | ------------------------------------------------- | -------------------------- |
| `design?` | `'material' \| 'ios'` | Design of the parent `AppBar`, then ThemeProvider | Visual design of the item. |

## Design: Material vs iOS

The `design` prop is `'material'` (default) or `'ios'`. When omitted, the `AppBar` uses the `design` set on the `ThemeProvider`, then `'material'`. A `design` prop on the `AppBar` always wins, and its `AppBarItem` children follow it unless they have their own `design`.

In the `ios` design the bar looks like a `UINavigationBar`, on every platform:

- At least `44` high with no vertical padding. The children are laid out with `space-between`, so a leading item and a trailing item sit at the two edges.
- A translucent style background: the system elevated background (`#FFFFFF` in light mode, `#1C1C1E` in dark mode) at about 95% opacity.
- A hairline bottom border in the system separator color, and no elevation or shadow.
- A string `title` is centered over the whole bar (not between the items) as a headline: `17` points, semibold, one line, in the system label color. The title does not receive touches.
- `AppBarItem` has a minimum `44` x `44` hit area with centered content.
- Actions take their tint from the component you place in them. Use `Button` or `IconButton` in the `ios` design, which render the system blue.
- `style`, `sx` and flat style props are applied on top of the iOS defaults.

## Examples

### Material app bar with a background

```tsx
<AppBar title="Settings" style={{ backgroundColor: '#6200ee' }}>
  <AppBarItem>
    <Text color="white">Done</Text>
  </AppBarItem>
</AppBar>
```

### Leading and trailing actions

```tsx
<AppBar>
  <AppBarItem>
    <Button variation="text" label="Back" onPress={goBack} />
  </AppBarItem>
  <AppBarItem>
    <Button variation="text" label="Edit" onPress={edit} />
  </AppBarItem>
</AppBar>
```

### iOS design

```tsx
<AppBar design="ios" title="Messages">
  <AppBarItem>
    <Button variation="text" label="Edit" onPress={edit} />
  </AppBarItem>
  <AppBarItem>
    <Button variation="text" label="Compose" onPress={compose} />
  </AppBarItem>
</AppBar>
```

### iOS design for the whole app

```tsx
<ThemeProvider design="ios">
  <AppBar title="Profile" />
</ThemeProvider>
```
