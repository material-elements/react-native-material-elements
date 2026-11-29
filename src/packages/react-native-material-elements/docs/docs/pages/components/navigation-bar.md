# NavigationBar

The `NavigationBar` is the primary navigation of an app with three to five top-level destinations. In the Material design it renders a Material 3 navigation bar: icons with labels, a pill shaped indicator behind the selected icon and a badge for counts. In the iOS design it renders a tab bar with the selected item tinted in system blue and a hairline top border.

It only renders the destinations, you decide what to show for the selected one. Use [Tabs](/components/tabs) to switch between views inside a screen.

## Import

```tsx
import { NavigationBar } from 'react-native-material-elements';
```

## Usage

The bar keeps its own selection, or is controlled with `value` and `onChange`.

```tsx
import React, { useState } from 'react';
import { Text } from 'react-native';
import { NavigationBar } from 'react-native-material-elements';

export const Example = () => {
  const [tab, setTab] = useState<string | number>('home');

  return (
    <>
      <Text>Current destination: {tab}</Text>
      <NavigationBar
        value={tab}
        onChange={value => setTab(value)}
        items={[
          { value: 'home', label: 'Home', icon: ({ color }) => <HomeIcon color={color} /> },
          { value: 'search', label: 'Search', icon: ({ color }) => <SearchIcon color={color} /> },
          { value: 'inbox', label: 'Inbox', badge: 3, icon: ({ color }) => <MailIcon color={color} /> },
        ]}
      />
    </>
  );
};
```

## Props

`NavigationBar` accepts every prop of React Native's `View` except `children`. The `ref` points to the container view. Accessibility props passed by the consumer win over the defaults.

| Property           | Type                                                                        | Default            | Description                                                                                                                          |
| ------------------ | --------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `items`            | `NavigationBarItem[]`                                                       | -                  | Destinations of the bar, see [NavigationBarItem](#navigationbaritem).                                                                |
| `value?`           | `string \| number`                                                          | -                  | Value of the selected item (see `NavigationBarItem.value`). Makes the bar controlled.                                                |
| `defaultValue?`    | `string \| number`                                                          | first item         | Value selected initially when the bar is uncontrolled.                                                                               |
| `onChange?`        | `(value: string \| number, index: number, item: NavigationBarItem) => void` | -                  | Called when the user selects a different, enabled item. It is not called for the item that is already selected.                      |
| `labelVisibility?` | `'always' \| 'selected' \| 'never'`                                         | `'always'`         | When the labels are visible. Material design only, the iOS tab bar always shows them. Hidden labels stay in the accessibility label. |
| `activeColor?`     | `string`                                                                    | -                  | Color of the selected item. Defaults to the theme primary color (iOS design: system blue).                                           |
| `inactiveColor?`   | `string`                                                                    | -                  | Color of the unselected items. Defaults to the theme gray (iOS design: system gray).                                                 |
| `indicatorColor?`  | `string`                                                                    | -                  | Color of the pill indicator. Material design only. Defaults to the active color at a low opacity.                                    |
| `badgeMax?`        | `number`                                                                    | `99`               | Highest count displayed in a badge, bigger counts are shown as `<max>+`.                                                             |
| `disabled?`        | `boolean`                                                                   | `false`            | Disables every item.                                                                                                                 |
| `style?`           | `StyleProp<ViewStyle>`                                                      | -                  | Styles of the bar container.                                                                                                         |
| `sx?`              | [Styles](/utils/base-styles)                                                | -                  | Additional styles of the bar container using the base styles.                                                                        |
| `itemStyle?`       | `StyleProp<ViewStyle>`                                                      | -                  | Styles of each item.                                                                                                                 |
| `labelStyle?`      | `StyleProp<TextStyle>`                                                      | -                  | Styles of each label.                                                                                                                |
| `testID?`          | `string`                                                                    | `'navigation-bar'` | `testID` of the container. Items, indicators and badges use `<testID>-item-<index>`, `-indicator-<index>` and `-badge-<index>`.      |
| `design?`          | `'material' \| 'ios'`                                                       | `'material'`       | Visual language of the bar. Takes precedence over the `ThemeProvider` `design`.                                                      |

### NavigationBarItem

| Property              | Type                | Default | Description                                                                                               |
| --------------------- | ------------------- | ------- | --------------------------------------------------------------------------------------------------------- |
| `label`               | `string`            | -       | Text of the item.                                                                                         |
| `value?`              | `string \| number`  | index   | Unique value of the item, reported by `onChange` and matched by the `value` prop of the bar.              |
| `icon?`               | `NavigationBarIcon` | -       | Icon node, or a function `({ color, selected }) => node` so the icon follows the active / inactive color. |
| `activeIcon?`         | `NavigationBarIcon` | `icon`  | Icon shown while the item is selected, for example a filled variant.                                      |
| `badge?`              | `number`            | -       | Count shown in a badge on the icon. Hidden when `0` or unset.                                             |
| `badgeDot?`           | `boolean`           | `false` | Shows a small dot badge without a count. Ignored when `badge` is set.                                     |
| `disabled?`           | `boolean`           | `false` | Disables the item: it is dimmed and cannot be selected.                                                   |
| `testID?`             | `string`            | -       | `testID` of the item, defaults to `<testID>-item-<index>`.                                                |
| `accessibilityLabel?` | `string`            | -       | Accessibility label of the item, defaults to the label followed by the badge count.                       |

## Design: Material vs iOS

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins.

| Aspect        | Material                                                                 | iOS                                                    |
| ------------- | ------------------------------------------------------------------------ | ------------------------------------------------------ |
| Container     | `80` tall, theme surface with a hairline top border.                     | `49` tall, elevated background with a hairline border. |
| Selected item | Theme primary color and a `64 x 32` pill that scales in behind the icon. | System blue icon and label, no indicator.              |
| Labels        | `12` px, bold when selected, can be hidden with `labelVisibility`.       | `10` pt medium, always visible.                        |
| Feedback      | Android ripple.                                                          | The pressed item fades to `0.3` opacity.               |
| Disabled item | `0.38` opacity.                                                          | `0.4` opacity.                                         |
| Badge         | Theme red.                                                               | System red.                                            |

## Examples

### Labels of the selected item only

```tsx
<NavigationBar labelVisibility="selected" items={items} defaultValue="home" />
```

### Badges and a dot

```tsx
<NavigationBar
  items={[
    { value: 'inbox', label: 'Inbox', icon: <Icon name="mail" />, badge: 120 },
    { value: 'updates', label: 'Updates', icon: <Icon name="bell" />, badgeDot: true },
  ]}
/>
```

### iOS tab bar

```tsx
<NavigationBar design="ios" items={items} value={tab} onChange={value => setTab(value)} />
```

## Notes

- The container has `accessibilityRole="tablist"` and every item `"tab"` with its `selected` and `disabled` state. The badge count is part of the accessibility label of the item, the badge itself is hidden from screen readers.
- The indicator animates with the native driver. It is not animated (duration `0`) when the user enabled "Reduce Motion" in the OS settings.
- The layout uses start and end positions only, so the bar and the badges mirror in right-to-left languages.
- Icons are not bundled with the library: pass any node, or a function receiving `{ color, selected }`.
