# SegmentedControl

The `SegmentedControl` component presents a small set of mutually exclusive options in a single row, with an animated thumb that slides to the selected segment. Use it to switch between a few related views or modes, such as _Day / Week / Month_.

## Import

```tsx
import { SegmentedControl } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { SegmentedControl } from 'react-native-material-elements';

export const Example = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <SegmentedControl
      data={['Day', 'Week', 'Month']}
      selectedIndex={selectedIndex}
      onChange={(_, index) => setSelectedIndex(index)}
    />
  );
};
```

## Props

`SegmentedControl` renders a `View`, so it accepts the `View` props (`style`, `testID`, …) and the flat style props from [Styles](/utils/base-styles) (for example `marginTop`).

| Property                                | Type                                                                     | Default          | Description                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------- |
| `data`                                  | `SegmentedControlDataInterface[]`                                        | -                | The segments, see [Data](#data). Required.                                                                          |
| `selectedIndex`                         | `number`                                                                 | `0`              | Index of the selected segment. The component is controlled, update it from `onChange`.                              |
| `onChange`                              | `(value: Partial<SegmentedControlDataInterface>, index: number) => void` | -                | Called with the pressed segment (for object segments the icons are omitted) and its index.                          |
| `activeSegmentLightModeBackgroundColor` | `string`                                                                 | `gray[100]`      | Color of the thumb in light mode.                                                                                   |
| `activeSegmentDarkModeBackgroundColor`  | `string`                                                                 | `gray[400]`      | Color of the thumb in dark mode.                                                                                    |
| `animatedSegmentStyle`                  | `ViewStyle`                                                              | -                | Styles of the animated thumb.                                                                                       |
| `segmentItemStyles`                     | `ViewStyle`                                                              | -                | Styles applied to the segments.                                                                                     |
| `applySegmentItemStyleIndex`            | `number`                                                                 | -                | Intended to restrict `segmentItemStyles` to one segment. Currently `segmentItemStyles` is applied to every segment. |
| `segmentTextStyle`                      | `TextStyle`                                                              | -                | Styles of the segment labels.                                                                                       |
| `applySegmentItemTextStyleIndex`        | `number`                                                                 | -                | Applies `segmentTextStyle` only to the segment with this index. All labels are styled when it is not passed.        |
| `segmentItemContainerStyles`            | `StyleProp<ViewStyle>`                                                   | -                | Styles of the row that wraps the icons and the title of an object segment.                                          |
| `segmentedControlItemTestId`            | `string`                                                                 | `segmented-item` | Test id prefix of the segments, the index is appended (`segmented-item-0`).                                         |
| `style`                                 | `StyleProp<ViewStyle>`                                                   | -                | Styles of the track.                                                                                                |
| `design`                                | `'material' \| 'ios'`                                                    | -                | Visual design. Defaults to the `design` of the `ThemeProvider`, then `'material'`.                                  |

### Data

Every entry of `data` is either a `string`, a `number`, or an object:

| Property                   | Type                   | Description                                       |
| -------------------------- | ---------------------- | ------------------------------------------------- |
| `title`                    | `string`               | The label of the segment.                         |
| `startIcon`                | `ReactNode`            | Element rendered before the title.                |
| `endIcon`                  | `ReactNode`            | Element rendered after the title.                 |
| `startIconContainerStyles` | `StyleProp<ViewStyle>` | Styles of the wrapper around `startIcon`.         |
| `endIconContainerStyles`   | `StyleProp<ViewStyle>` | Styles of the wrapper around `endIcon`.           |
| `containerStyles`          | `StyleProp<ViewStyle>` | Styles of the row that wraps the icons and title. |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed the control uses the `design` of the nearest `ThemeProvider` and falls back to `'material'`. A `design` prop on the control always wins over the `ThemeProvider`.

In the Material design the track is a 38 pt high, 8 pt rounded gray bar and the thumb is a light (or dark in dark mode) rounded rectangle with a small elevation.

In the iOS design the control looks like a native `UISegmentedControl` on every platform:

- **Track.** 32 pt high with a 9 pt radius, 2 pt padding and the iOS tertiary fill (a translucent gray that adapts to light and dark mode).
- **Thumb.** A 7 pt rounded white thumb in light mode (system gray in dark mode) with a soft iOS shadow and no Android elevation. `activeSegmentLightModeBackgroundColor` and `activeSegmentDarkModeBackgroundColor` still override the color, and `animatedSegmentStyle` is applied on top.
- **Labels.** System font at 13 pt in the iOS label color. The selected segment is semibold, the others medium weight. `segmentTextStyle` is applied on top.
- **Press feedback.** No ripple, a pressed segment fades to 30% opacity.

## Examples

### With icons

```tsx
import React, { useState } from 'react';
import { SegmentedControl, Text } from 'react-native-material-elements';

export const WithIcons = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <SegmentedControl
      selectedIndex={selectedIndex}
      onChange={(_, index) => setSelectedIndex(index)}
      data={[
        { title: 'List', startIcon: <Text>☰</Text> },
        { title: 'Grid', startIcon: <Text>▦</Text> },
      ]}
    />
  );
};
```

### Custom styling

```tsx
import React from 'react';
import { SegmentedControl } from 'react-native-material-elements';

export const Custom = () => (
  <SegmentedControl
    data={['One', 'Two', 'Three']}
    selectedIndex={1}
    activeSegmentLightModeBackgroundColor="#dbeafe"
    segmentTextStyle={{ fontWeight: '700' }}
    applySegmentItemTextStyleIndex={1}
  />
);
```

### iOS design

```tsx
import React, { useState } from 'react';
import { SegmentedControl, ThemeProvider } from 'react-native-material-elements';

export const IOSSegmentedControl = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <ThemeProvider design="ios">
      <SegmentedControl
        data={['Inbox', 'Sent', 'Drafts']}
        selectedIndex={selectedIndex}
        onChange={(_, index) => setSelectedIndex(index)}
      />
    </ThemeProvider>
  );
};
```
