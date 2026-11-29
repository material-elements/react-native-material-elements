# Tooltip

The `Tooltip` shows a short text next to an element, and the `Popover` shows arbitrary content next to it. Both wrap a trigger element, measure it with `measureInWindow` and render an overlay in a transparent `Modal`, placed on the side you ask for. The overlay flips to the opposite side when there is not enough room and is always kept inside the screen.

- `Tooltip` opens on **long press** by default and renders a plain text label.
- `Popover` opens on **press** by default and renders any content, with an optional heading.

## Import

```tsx
import { Tooltip, Popover } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Tooltip, Popover, Text, Button } from 'react-native-material-elements';

export const Example = () => (
  <>
    <Tooltip title="Add to favorites">
      <Text>Long press me</Text>
    </Tooltip>

    <Popover title="Filters" content="Choose how the list is sorted." placement="bottom">
      <Button title="Sort" />
    </Popover>
  </>
);
```

The overlay is closed by tapping anywhere outside of it (or with the hardware back button on Android).

## Props

`Tooltip` and `Popover` share the same props. `Tooltip` and `Popover` forward the `ref` to the pressable view that wraps the trigger.

| Property          | Type                                     | Default                                                     | Description                                                                                                                            |
| ----------------- | ---------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `children`        | `React.ReactNode`                        | -                                                           | The trigger. It is wrapped in a `Pressable` that is measured to position the overlay.                                                  |
| `content?`        | `React.ReactNode`                        | -                                                           | `Popover`: the content, a string is rendered with the default text style. `Tooltip`: the text when `title` is not set.                 |
| `title?`          | `React.ReactNode`                        | -                                                           | `Tooltip`: the tooltip text. `Popover`: an optional bold heading rendered above `content`.                                             |
| `open?`           | `boolean`                                | -                                                           | Controls the visibility. When set the overlay is controlled, update it in `onOpenChange`.                                              |
| `defaultOpen?`    | `boolean`                                | `false`                                                     | Initial visibility of the uncontrolled overlay.                                                                                        |
| `onOpenChange?`   | `(open: boolean) => void`                | -                                                           | Called when the overlay requests to open or close: trigger, backdrop press or hardware back. Called after `enterDelay` / `leaveDelay`. |
| `trigger?`        | `'press' \| 'longPress' \| 'controlled'` | `'longPress'` (`Tooltip`), `'press'` (`Popover`)            | What opens the overlay. With `controlled` the trigger does nothing and only `open` drives the overlay.                                 |
| `placement?`      | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` (`Tooltip`), `'bottom'` (`Popover`)                 | Preferred side of the trigger.                                                                                                         |
| `flip?`           | `boolean`                                | `true`                                                      | Flip to the opposite side when the preferred side does not fit and the opposite side has more room.                                    |
| `arrow?`          | `boolean`                                | `true` for the iOS `Popover`, `false` otherwise             | Show an arrow pointing at the trigger.                                                                                                 |
| `offset?`         | `number`                                 | `6`                                                         | Space in pixels between the trigger and the overlay. The size of the arrow is added when `arrow` is on.                                |
| `enterDelay?`     | `number`                                 | `0`                                                         | Delay in milliseconds before the overlay opens after it was requested.                                                                 |
| `leaveDelay?`     | `number`                                 | `0`                                                         | Delay in milliseconds before the overlay closes after it was requested.                                                                |
| `disabled?`       | `boolean`                                | `false`                                                     | Disables the trigger and keeps the overlay closed, even when `open` is `true`.                                                         |
| `design?`         | `'material' \| 'ios'`                    | `'material'`                                                | Visual language. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).           |
| `style?`          | `StyleProp<ViewStyle>`                   | -                                                           | Styles of the overlay bubble.                                                                                                          |
| `sx?`             | [Styles](/utils/base-styles)             | -                                                           | Additional styles of the overlay bubble using the base styles.                                                                         |
| `textStyle?`      | `StyleProp<TextStyle>`                   | -                                                           | Styles of the text of the tooltip, or of the string `title` / `content` of the popover.                                                |
| `wrapperStyle?`   | `StyleProp<ViewStyle>`                   | `{ alignSelf: 'flex-start' }`                               | Styles of the pressable view wrapping the trigger.                                                                                     |
| `testID?`         | `string`                                 | `'tooltip-trigger-test-id'` / `'popover-trigger-test-id'`   | `testID` of the trigger wrapper.                                                                                                       |
| `contentTestID?`  | `string`                                 | `'tooltip-content-test-id'` / `'popover-content-test-id'`   | `testID` of the overlay bubble. The arrow uses `<contentTestID>-arrow`.                                                                |
| `backdropTestID?` | `string`                                 | `'tooltip-backdrop-test-id'` / `'popover-backdrop-test-id'` | `testID` of the transparent backdrop that closes the overlay.                                                                          |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Overlay         | Material                                                                          | iOS                                                                                        |
| --------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Tooltip`       | M3 plain tooltip: inverse surface (`gray[800]`), `4` radius, `12` px medium text. | Dark rounded pill: `8` radius, `13` px white text, soft shadow. Lighter gray in dark mode. |
| `Popover`       | M3 rich tooltip: `gray[100]` surface, `12` radius, `16` padding, elevation `4`.   | Rounded `14` card with the elevated background, `14` padding, a large soft iOS shadow.     |
| Arrow (`arrow`) | Off by default.                                                                   | On by default for the `Popover`, off for the `Tooltip`.                                    |

Colors come from the active theme (any `themeVersion`, light and dark mode), the iOS design uses the iOS system colors.

## Examples

### Controlled popover

```tsx
const [open, setOpen] = useState(false);

<Popover
  trigger="controlled"
  open={open}
  onOpenChange={setOpen}
  placement="bottom"
  content={
    <View>
      <Text>Delete this item?</Text>
      <Button title="Delete" onPress={() => setOpen(false)} />
    </View>
  }>
  <Button title="Options" onPress={() => setOpen(true)} />
</Popover>;
```

### Tooltip with delays and an arrow

```tsx
<Tooltip title="Share" placement="bottom" arrow trigger="press" enterDelay={150} leaveDelay={100}>
  <IconButton icon={<ShareIcon />} />
</Tooltip>
```

### iOS popover with a heading

```tsx
<Popover design="ios" title="Appearance" content="Light, dark or automatic." placement="top">
  <Text>Display</Text>
</Popover>
```

## Notes

- The trigger is wrapped in a `Pressable`. If the child is itself pressable (a `Button`), the child captures the touch: use `trigger="controlled"` and open the overlay from the child's own `onPress` / `onLongPress`.
- `measureInWindow` is used for the position, so the overlay is placed correctly inside scroll views and navigation stacks. It is measured every time the overlay opens.
- The overlay is hidden (`opacity: 0`) for the first frame until the bubble itself is measured.
- The `Tooltip` bubble does not take touches, tapping it closes the overlay through the backdrop. The `Popover` bubble does, so its content can be interactive.
- Use the [`Menu`](/components/menu) for lists of actions.
