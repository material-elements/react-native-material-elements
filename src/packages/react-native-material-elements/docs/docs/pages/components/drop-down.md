# DropDown

The `DropDown` component shows a read-only input that opens a list of options when it is pressed. It supports single and multiple selection, an optional search field, headings, and adornments for both the input and the list items. Use it when people have to pick one (or several) values from a list that is too long for a segmented control or radio buttons.

## Import

```tsx
import { DropDown } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { DropDown } from 'react-native-material-elements';

const DATA = [
  { id: '1', title: 'First item' },
  { id: '2', title: 'Second item' },
  { id: '3', title: 'Third item' },
];

export const Example = () => <DropDown data={DATA} placeholder="Choose an item" onItemClicked={items => console.log(items)} />;
```

## Props

`DropDown` renders a `View`, so it also accepts the `View` props (`style`, `testID`, …).

| Property                             | Type                                                                                                         | Default     | Description                                                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `data`                               | `DropDownData[]`                                                                                             | -           | The options, each one is `{ id: string; title: string }`. Required.                                                  |
| `onItemClicked`                      | `(items: Array<Pick<DropDownData, 'id'>>) => void`                                                           | -           | Called with the updated selection when an option is pressed.                                                         |
| `selectedListItems`                  | `Array<Pick<DropDownData, 'id'>> \| null`                                                                    | -           | Selected options. When it is passed the selection is controlled by you, otherwise the component keeps its own state. |
| `placeholder`                        | `string`                                                                                                     | `Drop down` | Placeholder of the input while nothing is selected.                                                                  |
| `variation`                          | `'outlined' \| 'filled' \| 'icon'`                                                                           | `outlined`  | Style of the input: a [`TextField`](/components/text-field) variant, or an `IconInput`.                              |
| `multiselect`                        | `boolean`                                                                                                    | `false`     | Allows to select several options. The list stays open until it is dismissed.                                         |
| `multiselectMessage`                 | `string`                                                                                                     | -           | Text of the input when several options are selected. Defaults to `Selected items {count}`.                           |
| `showSelectedItem`                   | `boolean`                                                                                                    | `true`      | Highlights the selected options in the list.                                                                         |
| `displaySelectedAdornment`           | `boolean`                                                                                                    | `false`     | Renders `listItemStartAdornment` and `listItemEndAdornment` only for the selected options.                           |
| `activeItemColor`                    | `ColorValue`                                                                                                 | -           | Background color of the selected options.                                                                            |
| `inputStartAdornment`                | `ReactNode`                                                                                                  | -           | Element rendered at the start of the input.                                                                          |
| `inputEndAdornment`                  | `ReactNode`                                                                                                  | -           | Element rendered at the end of the input.                                                                            |
| `listItemStartAdornment`             | `ReactNode`                                                                                                  | -           | Element rendered at the start of every option.                                                                       |
| `listItemEndAdornment`               | `ReactNode`                                                                                                  | -           | Element rendered at the end of every option.                                                                         |
| `listItemTextProps`                  | `Pick<ListItemTextProps, 'disablePadding' \| 'alignItems'>`                                                  | -           | Props of the option text.                                                                                            |
| `listItemMinHeight`                  | `number`                                                                                                     | `20`        | Minimum height of an option.                                                                                         |
| `disableTextPadding`                 | `boolean`                                                                                                    | `false`     | Removes the padding of the option text.                                                                              |
| `listItemTestId`                     | `string`                                                                                                     | -           | Test id of every option.                                                                                             |
| `maxHeight`                          | `number`                                                                                                     | `200`       | Maximum height of the list.                                                                                          |
| `collapsable`                        | `boolean`                                                                                                    | -           | Passed to the list (`FlatList`) and the container view.                                                              |
| `search`                             | `boolean`                                                                                                    | `false`     | Shows a search field above the options that filters them by title.                                                   |
| `searchPlaceholder`                  | `string`                                                                                                     | `Search`    | Placeholder of the search field.                                                                                     |
| `searchProps`                        | `TextFieldProps`                                                                                             | -           | Props of the search field.                                                                                           |
| `searchContainerProps`               | `Omit<BoxProps, 'children'>`                                                                                 | -           | Props of the box that wraps the search field.                                                                        |
| `heading`                            | `string`                                                                                                     | -           | Heading rendered above the options.                                                                                  |
| `headingProps`                       | `Omit<TextProps, 'children'>`                                                                                | -           | Props of the heading text.                                                                                           |
| `subHeading`                         | `string`                                                                                                     | -           | Sub heading rendered under the heading.                                                                              |
| `subHeadingProps`                    | `Omit<TextProps, 'children'>`                                                                                | -           | Props of the sub heading text.                                                                                       |
| `onDropDownClicked`                  | `(event: GestureResponderEvent) => void`                                                                     | -           | Called when the input is pressed.                                                                                    |
| `dropDownInputTestId`                | `string`                                                                                                     | -           | Test id of the input.                                                                                                |
| `inputWrapperTouchableOpacityTestId` | `string`                                                                                                     | -           | Test id of the touchable that wraps the input.                                                                       |
| `inputWrapperTouchableOpacityProps`  | `TouchableOpacityProps`                                                                                      | -           | Props of the touchable that wraps the input.                                                                         |
| `listContainerProps`                 | `Omit<DropDownListContainerProps, 'open' \| 'onClose' \| 'inputLayoutRectangle' \| 'dropDownContainerRect'>` | -           | Props passed to the list container (the `DropDownListContainer` component), they win over the values above.          |
| `design`                             | `'material' \| 'ios'`                                                                                        | -           | Visual design. Defaults to the `design` of the `ThemeProvider`, then `'material'`.                                   |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed the dropdown uses the `design` of the nearest `ThemeProvider` and falls back to `'material'`. A `design` prop on the dropdown always wins over the `ThemeProvider`, and it is passed to the input, the search field and the options.

In the Material design the list is a 5 pt rounded surface with a thin gray border, light gray background and the selected option highlighted with a filled row.

In the iOS design the list looks like an iOS pop-up menu on every platform:

- **Surface.** 14 pt corner radius, the iOS elevated background (adapts to light and dark mode), a hairline separator colored border and a large soft iOS shadow. The Android elevation is reset.
- **Options.** The text uses the iOS label color at 17 pt, and the options are rendered in the iOS `ListItem` design.
- **Selection.** The selected option shows a systemBlue `✓` at its end instead of a filled row. `listItemEndAdornment` replaces the checkmark and `activeItemColor` is used as the row background when passed. `showSelectedItem` must stay `true` for the checkmark to appear.
- **Headings.** `heading` and `subHeading` use the footnote size with the iOS secondary label color.
- **Search.** The search field uses the iOS tertiary fill with a 10 pt radius.
- **Input.** The input is rendered with the iOS design of `TextField` (or `IconInput`).

## Examples

### Controlled selection

```tsx
import React, { useState } from 'react';
import { DropDown } from 'react-native-material-elements';

const DATA = [
  { id: '1', title: 'Apple' },
  { id: '2', title: 'Banana' },
  { id: '3', title: 'Cherry' },
];

export const Controlled = () => {
  const [selected, setSelected] = useState<Array<{ id: string }>>([{ id: '2' }]);

  return <DropDown data={DATA} selectedListItems={selected} onItemClicked={setSelected} />;
};
```

### Multiple selection with search

```tsx
<DropDown
  data={DATA}
  multiselect
  multiselectMessage="Fruits selected"
  search
  searchPlaceholder="Search fruits"
  heading="Fruits"
  subHeading="Pick as many as you like"
  onItemClicked={items => console.log(items)}
/>
```

### Filled input with adornments

```tsx
<DropDown
  data={DATA}
  variation="filled"
  inputStartAdornment={<Text>🍎</Text>}
  listItemEndAdornment={<Text>›</Text>}
  displaySelectedAdornment
/>
```

### iOS design

```tsx
import React from 'react';
import { DropDown, ThemeProvider } from 'react-native-material-elements';

export const IOSDropDown = () => (
  <ThemeProvider design="ios">
    <DropDown data={DATA} placeholder="Select a fruit" />
    <DropDown data={DATA} design="material" />
  </ThemeProvider>
);
```
