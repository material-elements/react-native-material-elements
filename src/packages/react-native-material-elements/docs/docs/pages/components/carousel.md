# Carousel

The `Carousel` component shows one item at a time in a horizontal, snapping list. It has a pagination dots indicator, optional autoplay, controlled and uncontrolled state and an optional peek of the adjacent items. It is built on React Native's `FlatList`, so it has no extra native dependency.

## Import

```tsx
import { Carousel } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Carousel } from 'react-native-material-elements';

export const Example = () => (
  <Carousel
    data={banners}
    keyExtractor={banner => banner.id}
    renderItem={({ item }) => <BannerCard banner={item} />}
    onIndexChange={index => console.log(index)}
  />
);
```

Every item fills the width of the carousel (minus the `peek`), give it the height you need.

## Props

`Carousel` accepts every prop of React Native's `View` except `children`. The `ref` points to the container view.

| Property                       | Type                                                | Default        | Description                                                                                                   |
| ------------------------------ | --------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------- |
| `data`                         | `readonly T[]`                                      | -              | Items of the carousel. Every item is one page.                                                                |
| `renderItem`                   | `({ item, index, active }) => ReactElement \| null` | -              | Renders one page. `active` is `true` for the visible item.                                                    |
| `keyExtractor?`                | `(item, index) => string`                           | index          | Returns a stable key for an item.                                                                             |
| `index?`                       | `number`                                            | -              | Controlled index of the visible item. Pair it with `onIndexChange`.                                           |
| `defaultIndex?`                | `number`                                            | `0`            | Initial index of the uncontrolled carousel.                                                                   |
| `onIndexChange?`               | `(index: number) => void`                           | -              | Called when the user swipes, the autoplay advances or a screen reader changes the page.                       |
| `autoPlay?`                    | `boolean`                                           | `false`        | Moves to the next item automatically. Paused while the user drags, off with reduced motion or a single item.  |
| `autoPlayInterval?`            | `number`                                            | `4000`         | Delay in milliseconds between two autoplay steps.                                                             |
| `loop?`                        | `boolean`                                           | `true`         | Autoplay returns to the first item after the last one. When `false` the autoplay stops at the last item.      |
| `peek?`                        | `number`                                            | `0`            | Width in pixels of the adjacent items kept visible on both sides of the current item.                         |
| `showIndicator?`               | `boolean`                                           | `true`         | Shows the pagination dots below the items.                                                                    |
| `color?`                       | `string`                                            | theme          | Color of the active dot. Defaults to the theme primary color (Material) or the system label color (iOS).      |
| `indicatorAccessibilityLabel?` | `string`                                            | `'Pagination'` | Accessibility label of the dots, the element screen readers adjust to change the page.                        |
| `style?`                       | `StyleProp<ViewStyle>`                              | -              | Styles of the container.                                                                                      |
| `sx?`                          | [Styles](/utils/base-styles)                        | -              | Additional styles of the container using the base styles.                                                     |
| `itemStyle?`                   | `StyleProp<ViewStyle>`                              | -              | Styles of the page wrapping every item.                                                                       |
| `indicatorStyle?`              | `StyleProp<ViewStyle>`                              | -              | Styles of the row holding the dots.                                                                           |
| `dotStyle?`                    | `StyleProp<ViewStyle>`                              | -              | Styles of every dot.                                                                                          |
| `activeDotStyle?`              | `StyleProp<ViewStyle>`                              | -              | Styles of the active dot.                                                                                     |
| `testID?`                      | `string`                                            | `'carousel'`   | `testID` of the container. The parts use `<testID>-list`, `-item-<n>`, `-indicator` and `-indicator-dot-<n>`. |
| `design?`                      | `'material' \| 'ios'`                               | `'material'`   | Visual language of the carousel. Takes precedence over the `ThemeProvider` `design`.                          |

## Controlled and uncontrolled

Without `index` the carousel keeps its own state, start it somewhere else with `defaultIndex`. With `index` the carousel follows the prop and scrolls to it when it changes, so update it from `onIndexChange`.

```tsx
const [index, setIndex] = React.useState(0);

<Carousel data={items} renderItem={renderItem} index={index} onIndexChange={setIndex} />;
```

## Design: Material vs iOS

| Aspect       | Material                                            | iOS                                        |
| ------------ | --------------------------------------------------- | ------------------------------------------ |
| Dots         | `8` px dots, the active dot is a `24` px wide pill. | `7` pt round dots, like a page control.    |
| Active color | Theme primary color.                                | System label color.                        |
| Inactive     | Theme gray `400`.                                   | System gray `3`.                           |
| Colors       | Follow the theme version and light / dark mode.     | Follow the iOS dark / light system colors. |

## Examples

### Peek of the adjacent items

```tsx
<Carousel data={cards} renderItem={renderCard} peek={32} />
```

### Autoplay

```tsx
<Carousel data={banners} renderItem={renderBanner} autoPlay autoPlayInterval={3000} loop />
```

The timer restarts after every page change, so a manual swipe delays the next step by a full interval.

## Notes

- Autoplay pauses while the user drags and stays off when the user enabled "Reduce Motion". With reduced motion, programmatic page changes jump without animation.
- The dots element has `accessibilityRole="adjustable"` with an `accessibilityValue` (`now`, `max` and a `Page 2 of 4` text). Screen readers change the page with the increment and decrement actions, so keep `showIndicator` on for assistive technologies. Items that are not visible are hidden from screen readers.
- The layout follows the layout direction: the first item is at the start edge and the dots mirror in right-to-left languages.
- In controlled mode update `index` from `onIndexChange`, otherwise the list stays on the page the user swiped to.
- The width is measured with `onLayout`, the pages are sized after the first layout.
