# Tabs

The `Tabs` component lets the user switch between a small set of related views. In the Material design it renders a row of tabs with a sliding underline indicator, in the iOS design it renders a bottom tab bar with the icon above the label, the selected tab tinted in system blue and a hairline top border.

## Import

```tsx
import { Tabs } from 'react-native-material-elements';
```

## Usage

`Tabs` only renders the tab headers, you decide what to show for the selected tab. It can manage the selection itself, or be controlled with `value` or `selectedIndex`.

```tsx
import React, { useState } from 'react';
import { Text } from 'react-native';
import { Tabs } from 'react-native-material-elements';

export const Example = () => {
  const [index, setIndex] = useState(0);

  return (
    <>
      <Tabs
        items={[{ label: 'Photos' }, { label: 'Albums' }, { label: 'Shared' }]}
        selectedIndex={index}
        onChange={(_value, nextIndex) => setIndex(nextIndex)}
      />
      <Text>Selected tab: {index}</Text>
    </>
  );
};
```

## Props

`Tabs` accepts every prop of React Native's `View` except `children`. The `ref` points to the container view.

| Property          | Type                                                               | Default      | Description                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------ | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`           | `TabsItem[]`                                                       | -            | Tabs to render, see [TabsItem](#tabsitem).                                                                                                                      |
| `value?`          | `string \| number`                                                 | -            | Value of the selected tab (see `TabsItem.value`). Takes precedence over `selectedIndex`. A value that matches no tab leaves every tab unselected.               |
| `selectedIndex?`  | `number`                                                           | -            | Index of the selected tab. When neither `value` nor `selectedIndex` is provided the component keeps its own selection.                                          |
| `defaultIndex?`   | `number`                                                           | `0`          | Index selected initially when the tabs are uncontrolled.                                                                                                        |
| `onChange?`       | `(value: string \| number, index: number, item: TabsItem) => void` | -            | Called when the user selects a different, enabled tab. It is not called for the tab that is already selected. `value` is `item.value`, or the index when unset. |
| `scrollable?`     | `boolean`                                                          | `false`      | Lets the tabs scroll horizontally and size themselves to their content (Material: at least `90` wide). The selected tab is scrolled to the center.              |
| `iconPosition?`   | `'top' \| 'start'`                                                 | `'top'`      | Position of the icon relative to the label: above it, or before it.                                                                                             |
| `showIndicator?`  | `boolean`                                                          | `true`       | Shows the sliding indicator below the selected tab. Material design only, the iOS tab bar has no indicator.                                                     |
| `indicatorColor?` | `ColorValue`                                                       | -            | Color of the indicator. Defaults to the active color.                                                                                                           |
| `activeColor?`    | `string`                                                           | -            | Color of the selected tab (label and icon). Defaults to the theme primary color (iOS design: systemBlue).                                                       |
| `inactiveColor?`  | `string`                                                           | -            | Color of the unselected tabs. Defaults to the theme gray (iOS design: system gray).                                                                             |
| `badgeMax?`       | `number`                                                           | `99`         | Highest count displayed in a badge, bigger counts are shown as `<max>+`.                                                                                        |
| `disabled?`       | `boolean`                                                          | `false`      | Disables every tab.                                                                                                                                             |
| `style?`          | `StyleProp<ViewStyle>`                                             | -            | Styles of the tabs container.                                                                                                                                   |
| `sx?`             | [Styles](/utils/base-styles)                                       | -            | Additional styles of the tabs container using the base styles.                                                                                                  |
| `tabStyle?`       | `StyleProp<ViewStyle>`                                             | -            | Styles of each tab.                                                                                                                                             |
| `labelStyle?`     | `StyleProp<TextStyle>`                                             | -            | Styles of each label.                                                                                                                                           |
| `indicatorStyle?` | `StyleProp<ViewStyle>`                                             | -            | Styles of the indicator.                                                                                                                                        |
| `testID?`         | `string`                                                           | `'tabs'`     | `testID` of the container. The tabs, indicator and badges use `<testID>-tab-<index>`, `<testID>-indicator` and `<testID>-badge-<index>`.                        |
| `design?`         | `'material' \| 'ios'`                                              | `'material'` | Visual language of the tabs. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                        |

### TabsItem

| Property              | Type               | Default | Description                                                                                               |
| --------------------- | ------------------ | ------- | --------------------------------------------------------------------------------------------------------- |
| `label?`              | `string`           | -       | Text of the tab.                                                                                          |
| `value?`              | `string \| number` | index   | Unique value of the tab, reported by `onChange` and matched by the `value` prop of the `Tabs`.            |
| `icon?`               | `TabsIcon`         | -       | Icon node, or a function `({ color, selected }) => node` so the icon follows the active / inactive color. |
| `badge?`              | `number`           | -       | Count shown in a badge on the tab. The badge is hidden when the count is `0` or unset.                    |
| `disabled?`           | `boolean`          | `false` | Disables the tab: it is dimmed and cannot be selected.                                                    |
| `testID?`             | `string`           | -       | `testID` of the tab, defaults to `<testID>-tab-<index>`.                                                  |
| `accessibilityLabel?` | `string`           | -       | Accessibility label of the tab, defaults to the label.                                                    |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Aspect         | Material                                                                      | iOS                                                             |
| -------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Container      | Hairline bottom border in the theme gray.                                     | Elevated background with a hairline top border, like a tab bar. |
| Selected tab   | Theme primary color and a `3` px underline that slides to the selected tab.   | System blue label and icon, no indicator.                       |
| Unselected tab | Theme gray.                                                                   | System gray.                                                    |
| Tab size       | At least `48` tall (`64` with an icon above the label), `16` px side padding. | `49` tall, `10` pt medium label.                                |
| Feedback       | Android ripple.                                                               | The pressed tab fades to `0.3` opacity.                         |
| Disabled tab   | `0.38` opacity.                                                               | `0.4` opacity.                                                  |
| Badge          | Theme red.                                                                    | System red.                                                     |

## Examples

### Scrollable tabs

```tsx
const categories = ['Trending', 'Music', 'Gaming', 'News', 'Sports', 'Learning', 'Fashion'];

<Tabs scrollable items={categories.map(label => ({ label }))} />;
```

### Icons, badges and disabled tabs

The icon function receives the color to draw with, so any icon library works.

```tsx
import { Tabs } from 'react-native-material-elements';
import Icon from 'react-native-vector-icons/Ionicons';

<Tabs
  items={[
    { value: 'inbox', label: 'Inbox', badge: 12, icon: ({ color }) => <Icon name="mail" size={22} color={color} /> },
    { value: 'sent', label: 'Sent', icon: ({ color }) => <Icon name="send" size={22} color={color} /> },
    { value: 'archive', label: 'Archive', disabled: true, icon: ({ color }) => <Icon name="archive" size={22} color={color} /> },
  ]}
  value={folder}
  onChange={value => setFolder(value as string)}
/>;
```

### iOS bottom tab bar

```tsx
import { Tabs } from 'react-native-material-elements';

export const BottomBar = () => (
  <Tabs
    design="ios"
    items={[
      { label: 'Home', icon: ({ color }) => <HomeIcon color={color} /> },
      { label: 'Search', icon: ({ color }) => <SearchIcon color={color} /> },
      { label: 'Profile', badge: 3, icon: ({ color }) => <UserIcon color={color} /> },
    ]}
    selectedIndex={tab}
    onChange={(_value, index) => setTab(index)}
  />
);
```

### Custom colors and indicator

```tsx
<Tabs
  items={[{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }]}
  activeColor="#6200ee"
  inactiveColor="#9e9e9e"
  indicatorStyle={{ height: 4 }}
  style={{ backgroundColor: '#fafafa' }}
/>
```

## Notes

- The tab headers are rendered with `accessibilityRole="tablist"` and `"tab"`, and each tab exposes its `selected` and `disabled` state.
- The indicator is positioned from the measured tab layouts, it appears once the selected tab has been laid out.
- Icons are not bundled with the library: pass any node, or a function receiving `{ color, selected }`.
- In dark mode the theme colors are used automatically, and the iOS design switches to the iOS dark system colors.
