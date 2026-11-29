# EmptyState

The `EmptyState` component tells the user that there is nothing to show yet and what to do about it: an empty inbox, a search without results, a cart without items. It has slots for an icon or illustration, a title, a description and up to two actions.

## Import

```tsx
import { EmptyState } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Button, EmptyState } from 'react-native-material-elements';

export const Example = () => (
  <EmptyState
    icon={<InboxIllustration />}
    title="No messages yet"
    description="When someone writes to you, the conversation shows up here."
    action={<Button label="Compose" onPress={compose} />}
    secondaryAction={<Button label="Learn more" variation="outlined" onPress={openHelp} />}
  />
);
```

Every slot is optional, only the ones you pass are rendered.

## Props

`EmptyState` accepts every prop of React Native's `View`. The `ref` points to the container view.

| Property            | Type                             | Default         | Description                                                                                                                             |
| ------------------- | -------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `icon?`             | `ReactNode`                      | -               | Icon or illustration shown above the title. Any node, for example an `Image` or an icon.                                                |
| `title?`            | `ReactNode`                      | -               | Headline. A string or number is rendered with the title style, any other node is rendered as is. Exposed as a header to screen readers. |
| `description?`      | `ReactNode`                      | -               | Supporting text under the title. A string or number is rendered with the description style.                                             |
| `action?`           | `ReactNode`                      | -               | Primary action, usually a filled `Button`.                                                                                              |
| `secondaryAction?`  | `ReactNode`                      | -               | Secondary action, usually a text `Button`. Rendered before the primary action in the same row, wrapping on narrow containers.           |
| `children?`         | `ReactNode`                      | -               | Extra content rendered between the description and the actions.                                                                         |
| `size?`             | `'small' \| 'medium' \| 'large'` | `'medium'`      | Spacing and text sizes. Use `small` inside lists and cards, `large` for a full screen.                                                  |
| `style?`            | `StyleProp<ViewStyle>`           | -               | Styles of the container.                                                                                                                |
| `sx?`               | [Styles](/utils/base-styles)     | -               | Additional styles of the container using the base styles.                                                                               |
| `titleStyle?`       | `StyleProp<TextStyle>`           | -               | Styles of the title.                                                                                                                    |
| `descriptionStyle?` | `StyleProp<TextStyle>`           | -               | Styles of the description.                                                                                                              |
| `actionsStyle?`     | `StyleProp<ViewStyle>`           | -               | Styles of the row holding the actions.                                                                                                  |
| `testID?`           | `string`                         | `'empty-state'` | `testID` of the container. The slots use `<testID>-icon`, `-title`, `-description`, `-content` and `-actions`.                          |
| `design?`           | `'material' \| 'ios'`            | `'material'`    | Visual language of the empty state. Takes precedence over the `ThemeProvider` `design`.                                                 |

## Design: Material vs iOS

| Aspect      | Material                                        | iOS                                        |
| ----------- | ----------------------------------------------- | ------------------------------------------ |
| Title       | Theme gray `900`, medium weight (`20` px).      | System label color, semibold (`20` pt).    |
| Description | Theme gray `600` (`14` px).                     | System secondary label (`15` pt).          |
| Colors      | Follow the theme version and light / dark mode. | Follow the iOS dark / light system colors. |

The sizes in the table are for `size="medium"`.

## Examples

### Search without results

```tsx
<EmptyState
  size="small"
  icon={<SearchIcon />}
  title="No results"
  description="Try a different search term."
  action={<Button label="Clear filters" variation="outlined" onPress={clear} />}
/>
```

### Custom content

```tsx
<EmptyState title="You are offline" description="Check your connection and try again.">
  <Text>Last synced 5 minutes ago</Text>
</EmptyState>
```

## Notes

- The title has `accessibilityRole="header"`. Give an image passed as `icon` an `accessibilityLabel` when it carries meaning, or `accessible={false}` when it is decorative.
- The layout is centered and the actions row follows the layout direction, so it mirrors in right-to-left languages.
- `EmptyState` has no animation.
