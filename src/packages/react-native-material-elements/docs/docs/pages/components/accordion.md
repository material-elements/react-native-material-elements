# Accordion

The `Accordion` component shows a collapsible section: a summary row that expands and collapses an animated details area when pressed. Use it to hide secondary content such as FAQs, filters or advanced settings.

An accordion is composed of `Accordion` (the surface), `AccordionSummary` (the pressable row, which also receives the details through its `accordionDetails` prop) and `AccordionDetails` (the expanded content).

## Import

```tsx
import { Accordion, AccordionSummary, AccordionDetails } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Accordion>
      <AccordionSummary
        expandIcon={<Text>v</Text>}
        accordionDetails={
          <AccordionDetails>
            <Text variation="h5">Lorem ipsum dolor sit amet consectetur adipisicing elit.</Text>
          </AccordionDetails>
        }>
        <Text>Accordion 1</Text>
      </AccordionSummary>
    </Accordion>
  );
};
```

## Props

### Accordion

`Accordion` is built on [Box](/components/box): it accepts every `View` prop, flat style props, `sx`, `style` and a `ref`. Its children receive the `disabled` prop when `disable` is set.

| Property   | Type                         | Default                                   | Description                                                                                                                           |
| ---------- | ---------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `square`   | `boolean`                    | `false`                                   | Removes the rounded corners.                                                                                                          |
| `disable`  | `boolean`                    | `false`                                   | Disables the accordion: the summary is not pressable and the surface is dimmed (`0.5` opacity in material).                           |
| `sx`       | [Styles](/utils/base-styles) | `undefined`                               | Additional styles using the `BaseStyles` type.                                                                                        |
| `style`    | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles of the surface.                                                                                                         |
| `design`   | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Visual language of the accordion. When set it is also passed to the children. See [Design: Material vs iOS](#design-material-vs-ios). |
| `children` | `ReactNode`                  | `undefined`                               | Usually one or more `AccordionSummary`.                                                                                               |

### AccordionSummary

`AccordionSummary` accepts a `ref` and all the React Native `TouchableWithoutFeedback` props (`onPress`, `disabled`, `onPressIn`, ...) and flat style props. `style` styles the summary row.

| Property                          | Type                   | Default                                   | Description                                                                                                |
| --------------------------------- | ---------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `accordionDetails`                | `ReactNode`            | `undefined`                               | Content shown when the accordion is expanded, usually an `AccordionDetails`.                               |
| `expandIcon`                      | `ThemedIconProp`       | `undefined`                               | Icon (or function `(theme) => ReactNode`) that rotates when the accordion is expanded.                     |
| `startAdornment`                  | `ThemedIconProp`       | `undefined`                               | Element displayed at the start of the summary.                                                             |
| `startAdornmentContainerStyle`    | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the start adornment container.                                                                   |
| `defaultExpanded`                 | `boolean`              | `false`                                   | Whether the accordion is expanded. Changing it expands or collapses the accordion.                         |
| `onExpand`                        | `() => void`           | `undefined`                               | Called when the accordion expands.                                                                         |
| `topBorder`                       | `boolean`              | `undefined`                               | Shows a border at the top of the summary.                                                                  |
| `bottomBorder`                    | `boolean`              | `undefined`                               | Shows a border at the bottom of the summary.                                                               |
| `summaryChildWrapperStyles`       | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the wrapper around the summary content and start adornment.                                      |
| `childrenWrapperStyles`           | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the wrapper around the children.                                                                 |
| `expandIconWrapperStyles`         | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the wrapper around the expand icon.                                                              |
| `accordionWrapperStyles`          | `StyleProp<ViewStyle>` | `undefined`                               | Styles of the wrapper around the details.                                                                  |
| `rotateAnimationDuration`         | `number`               | `150`                                     | Duration (ms) of the expand icon rotation.                                                                 |
| `rotateAnimationRange`            | `[string, string]`     | `['0deg', '180deg']`                      | Start and end rotation of the expand icon. In the iOS design the default chevron uses `['0deg', '90deg']`. |
| `heightValueAnimationDuration`    | `number`               | `200`                                     | Duration (ms) of the height animation of the details.                                                      |
| `accordionDetailsOpacityDuration` | `number`               | `200`                                     | Duration (ms) of the opacity animation of the details.                                                     |
| `headerTestId`                    | `string`               | `undefined`                               | `testID` of the summary row.                                                                               |
| `design`                          | `'material' \| 'ios'`  | ThemeProvider `design`, else `'material'` | Visual language of the summary. See [Design: Material vs iOS](#design-material-vs-ios).                    |
| `children`                        | `ReactNode`            | `undefined`                               | Content of the summary row.                                                                                |

### AccordionDetails

A `View` that holds the expanded content. It accepts every `View` prop, flat style props, a `ref`, and:

| Property  | Type                   | Default                                   | Description                                                                                  |
| --------- | ---------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- |
| `disable` | `boolean`              | `undefined`                               | Dims the details (`0.5` opacity in material) and passes `disabled` to its children.          |
| `style`   | `StyleProp<ViewStyle>` | `undefined`                               | Custom styles. By default the details have `8` top, `12` horizontal and `15` bottom padding. |
| `design`  | `'material' \| 'ios'`  | ThemeProvider `design`, else `'material'` | Visual language of the details. See [Design: Material vs iOS](#design-material-vs-ios).      |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design, on every platform (including Android), the accordion is a grouped row:

- **Accordion** is a rounded surface (`borderRadius` 10, clipped, `0` with `square`) filled with the iOS elevated background color (white in light mode, `#1C1C1E` in dark mode). A disabled accordion is dimmed to `0.4` opacity.
- **AccordionSummary** is a row with a minimum height of `44` and a padding of `11` / `16`. While pressed it is highlighted in gray. The content takes the remaining width and the start adornment gets a trailing space of `12`.
- **Chevron**: when no `expandIcon` is passed a right pointing iOS disclosure chevron is drawn that rotates by `90deg` when the accordion expands. If you pass your own `expandIcon` it is used as is and rotates with `rotateAnimationRange`.
- `topBorder` and `bottomBorder` use a hairline in the iOS separator color.
- **AccordionDetails** has `4` top, `16` horizontal and `16` bottom padding.
- Set `design` on `Accordion` to apply it to its `AccordionSummary` children as well. `AccordionSummary` and `AccordionDetails` also resolve the design on their own (component prop, then ThemeProvider), so they work with `<ThemeProvider design="ios">` when the details are passed through `accordionDetails`.
- Your `sx`, `style` and flat style props are still applied on top of the iOS defaults.

## Examples

### Accordion list

```tsx
import React from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Text } from 'react-native-material-elements';

const items = [
  { title: 'What is this library?', body: 'A Material and iOS styled component library for React Native.' },
  { title: 'Can I use it on Android?', body: 'Yes, both designs work on iOS and Android.' },
];

export const Faq: React.FC = () => (
  <Accordion square>
    {items.map((item, index) => (
      <AccordionSummary
        key={item.title}
        topBorder={index > 0}
        expandIcon={<Text>v</Text>}
        accordionDetails={
          <AccordionDetails>
            <Text variation="h5">{item.body}</Text>
          </AccordionDetails>
        }>
        <Text>{item.title}</Text>
      </AccordionSummary>
    ))}
  </Accordion>
);
```

### Expanded by default with a callback

```tsx
<Accordion>
  <AccordionSummary
    defaultExpanded
    onExpand={() => console.log('expanded')}
    accordionDetails={
      <AccordionDetails>
        <Text>Details</Text>
      </AccordionDetails>
    }>
    <Text>Open by default</Text>
  </AccordionSummary>
</Accordion>
```

### Disabled accordion

```tsx
<Accordion disable>
  <AccordionSummary
    accordionDetails={
      <AccordionDetails>
        <Text>Hidden</Text>
      </AccordionDetails>
    }>
    <Text>Disabled</Text>
  </AccordionSummary>
</Accordion>
```

### iOS grouped row

```tsx
<Accordion design="ios">
  <AccordionSummary
    accordionDetails={
      <AccordionDetails>
        <Text variation="h5">The chevron rotates when the row expands.</Text>
      </AccordionDetails>
    }>
    <Text>Advanced</Text>
  </AccordionSummary>
</Accordion>
```

### iOS design for the whole app

```tsx
import { Accordion, AccordionDetails, AccordionSummary, Text, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Accordion>
      <AccordionSummary
        accordionDetails={
          <AccordionDetails>
            <Text>Details</Text>
          </AccordionDetails>
        }>
        <Text>Summary</Text>
      </AccordionSummary>
    </Accordion>
  </ThemeProvider>
);
```
