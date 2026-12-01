# Timeline

The `Timeline` component shows events in chronological order as a vertical list. Each item has a dot or an icon on a connector line, a title, an optional description and an optional timestamp. Use it for order tracking, activity feeds and change histories.

## Import

```tsx
import { Timeline } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Timeline } from 'react-native-material-elements';

export const Example = () => (
  <Timeline
    items={[
      { title: 'Order placed', description: 'We received your order.', timestamp: 'Mon, 09:12', status: 'success' },
      { title: 'Out for delivery', timestamp: 'Tue, 08:05', status: 'primary' },
      { title: 'Delivered', timestamp: 'Expected Tue, 12:00' },
    ]}
  />
);
```

## Props

`Timeline` accepts every prop of React Native's `View`. The `ref` points to the container view.

| Property            | Type                              | Default      | Description                                                                                                                                              |
| ------------------- | --------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`             | [`TimelineItem[]`](#timelineitem) | -            | Events in display order. The connector is drawn between items, not after the last one.                                                                   |
| `style?`            | `StyleProp<ViewStyle>`            | -            | Styles of the container.                                                                                                                                 |
| `sx?`               | [Styles](/utils/base-styles)      | -            | Additional styles of the container using the base styles.                                                                                                |
| `itemStyle?`        | `StyleProp<ViewStyle>`            | -            | Styles of every item row.                                                                                                                                |
| `connectorStyle?`   | `StyleProp<ViewStyle>`            | -            | Styles of the connector line.                                                                                                                            |
| `titleStyle?`       | `StyleProp<TextStyle>`            | -            | Styles of the item titles.                                                                                                                               |
| `descriptionStyle?` | `StyleProp<TextStyle>`            | -            | Styles of the item descriptions.                                                                                                                         |
| `timestampStyle?`   | `StyleProp<TextStyle>`            | -            | Styles of the item timestamps.                                                                                                                           |
| `testID?`           | `string`                          | `'timeline'` | `testID` of the container. Items use `<testID>-item-<index>` with the parts `-marker`, `-connector`, `-title`, `-description` and `-timestamp` appended. |
| `design?`           | `'material' \| 'ios'`             | `'material'` | Visual language of the timeline. Takes precedence over the `ThemeProvider` `design`.                                                                     |

### TimelineItem

| Property              | Type                                                          | Default     | Description                                                                                                         |
| --------------------- | ------------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------- |
| `title`               | `ReactNode`                                                   | -           | Headline of the event. A string or number is rendered with the title style, any other node is rendered as is.       |
| `description?`        | `ReactNode`                                                   | -           | Supporting text under the title.                                                                                    |
| `timestamp?`          | `ReactNode`                                                   | -           | Date or time of the event, under the description.                                                                   |
| `icon?`               | `ReactElement \| (theme) => ReactElement`                     | -           | Icon shown in a filled circle instead of the dot. Use a light colored icon, the circle has the status color.        |
| `status?`             | `'default' \| 'primary' \| 'success' \| 'warning' \| 'error'` | `'default'` | Color of the dot or icon circle.                                                                                    |
| `key?`                | `string`                                                      | index       | Stable React key.                                                                                                   |
| `testID?`             | `string`                                                      | index       | Replaces the index in the item `testID`.                                                                            |
| `accessibilityLabel?` | `string`                                                      | -           | Screen reader label of the item. Defaults to the title, description and timestamp when they are strings or numbers. |

## Design: Material vs iOS

| Aspect    | Material                                        | iOS                                        |
| --------- | ----------------------------------------------- | ------------------------------------------ |
| Dot       | `12` px, theme status colors.                   | `10` pt, system status colors.             |
| Connector | `2` px, theme gray `300`.                       | Hairline, system separator color.          |
| Title     | Theme gray `900`, medium weight (`16` px).      | System label color, semibold (`17` pt).    |
| Colors    | Follow the theme version and light / dark mode. | Follow the iOS dark / light system colors. |

## Examples

### With icons

```tsx
<Timeline
  items={[
    { title: 'Build passed', timestamp: '2 min ago', status: 'success', icon: <CheckIcon /> },
    {
      title: 'Deploy failed',
      description: 'Health check timed out.',
      status: 'error',
      icon: theme => <AlertIcon color={theme.white[50]} />,
    },
  ]}
/>
```

### iOS design

```tsx
<Timeline design="ios" items={items} />
```

## Notes

- The container has `accessibilityRole="list"` and every item is one accessible element, so a screen reader reads "title, description, timestamp" in one step. Pass `accessibilityLabel` on an item when the title is not text.
- The dot, icon and connector are part of the item element, they are not focused on their own.
- The layout uses `flexDirection: 'row'` and `marginStart`, so the line and the content mirror in right-to-left languages.
- `Timeline` has no animation, so there is nothing to disable for reduced motion.
