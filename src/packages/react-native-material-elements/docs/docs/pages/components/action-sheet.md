# ActionSheet

The `ActionSheet` presents a short list of actions related to the current context in a sheet that slides up from the bottom of the screen. In the iOS design it is a `UIAlertController` action sheet, in the Material design it is a Material 3 modal bottom sheet with a list of actions.

Use an action sheet to let people choose between a few related actions. Mark the action that deletes or discards data as `destructive`, and keep the number of options small. For longer content or a draggable surface use the [BottomSheet](/components/bottom-sheet).

## Import

```tsx
import { ActionSheet } from 'react-native-material-elements';
```

## Usage

The `ActionSheet` is a controlled component: keep `visible` in your state and set it to `false` in `onClose`.

```tsx
import React, { useState } from 'react';
import { ActionSheet, Button } from 'react-native-material-elements';

export const Example = () => {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button label="Photo options" onPress={() => setVisible(true)} />
      <ActionSheet
        visible={visible}
        onClose={() => setVisible(false)}
        title="Photo"
        message="What would you like to do?"
        options={[
          { label: 'Share', onPress: () => share() },
          { label: 'Edit', onPress: () => edit() },
          { label: 'Delete', destructive: true, onPress: () => remove() },
        ]}
      />
    </>
  );
};
```

An option press calls `onClose` first and then the `onPress` of the option, so a single `setVisible(false)` closes the sheet for every action.

## Props

`ActionSheet` also accepts the props of React Native's `View`, they are applied to the sheet container. The `ref` points to the sheet container.

| Property                  | Type                         | Default                                   | Description                                                                                                                               |
| ------------------------- | ---------------------------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `visible`                 | `boolean`                    | -                                         | Whether the sheet is shown. The sheet slides in and out when it changes.                                                                  |
| `onClose?`                | `() => void`                 | -                                         | Called on a backdrop press, on the Cancel action, on the hardware back button and after an option press (see `closeOnOptionPress`).       |
| `title?`                  | `string`                     | -                                         | Title shown at the top of the sheet.                                                                                                      |
| `message?`                | `string`                     | -                                         | Message shown below the title.                                                                                                            |
| `options?`                | `ActionSheetOption[]`        | `[]`                                      | Actions of the sheet, see [Option](#option).                                                                                              |
| `cancelLabel?`            | `string`                     | `'Cancel'`                                | Label of the cancel action.                                                                                                               |
| `showCancel?`             | `boolean`                    | `true` in iOS design, `false` in Material | Whether to show the cancel action. Pressing it calls `onClose`.                                                                           |
| `dismissOnBackdropPress?` | `boolean`                    | `true`                                    | Whether a press on the dimmed backdrop calls `onClose`.                                                                                   |
| `closeOnOptionPress?`     | `boolean`                    | `true`                                    | Whether `onClose` is called when an option is pressed.                                                                                    |
| `style?`                  | `StyleProp<ViewStyle>`       | -                                         | Styles of the sheet container.                                                                                                            |
| `sx?`                     | [Styles](/utils/base-styles) | -                                         | Additional styles of the sheet container using the base styles.                                                                           |
| `testID?`                 | `string`                     | `'action-sheet'`                          | `testID` of the sheet. Derived ids: `<testID>-root`, `-backdrop`, `-title`, `-message`, `-option-<index>` and `-cancel`.                  |
| `design?`                 | `'material' \| 'ios'`        | `'material'`                              | Visual language of the sheet. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

### Option

| Property       | Type              | Default                   | Description                                                          |
| -------------- | ----------------- | ------------------------- | -------------------------------------------------------------------- |
| `label`        | `string`          | -                         | Text of the option.                                                  |
| `onPress?`     | `() => void`      | -                         | Called when the option is pressed, after `onClose`.                  |
| `destructive?` | `boolean`         | `false`                   | Renders the label in the error color (system red in the iOS design). |
| `disabled?`    | `boolean`         | `false`                   | Dims the option and ignores presses.                                 |
| `icon?`        | `React.ReactNode` | -                         | Node rendered before the label.                                      |
| `testID?`      | `string`          | `<testID>-option-<index>` | `testID` of the option.                                              |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the Material design the `ActionSheet` is a Material 3 modal bottom sheet:

- A surface with `28` px rounded top corners, a `32` x `4` drag handle (decorative) and a list of `56` px high rows with the label in the theme text color, so every `themeVersion` (`v1` - `v5`) and dark mode apply.
- Destructive options use the theme error color, disabled options are dimmed to `0.38`.
- The cancel action is hidden by default, people close the sheet with a backdrop press. Enable it with `showCancel`.
- The backdrop is a `32%` black scrim.

In the iOS design it is a `UIAlertController` action sheet:

- Floats `8` px above the bottom with the options in a rounded (`14` px) group, separated by hairline lines, and the optional title and message centered in a footnote header.
- Labels are `20` px system blue, `destructive` options are system red and disabled options are dimmed to `0.4`.
- A separate bold Cancel card (shown by default) sits below the group with an `8` px gap.
- The backdrop uses the iOS dim color, pressed rows get the iOS fill color and the colors follow the light or dark mode.

## Examples

### Destructive and disabled options

```tsx
<ActionSheet
  visible={visible}
  onClose={close}
  title="Delete conversation?"
  message="This action cannot be undone."
  options={[
    { label: 'Mute', onPress: mute },
    { label: 'Archive', onPress: archive, disabled: !canArchive },
    { label: 'Delete', onPress: remove, destructive: true },
  ]}
/>
```

### Material list with icons and a cancel action

```tsx
<ActionSheet
  visible={visible}
  onClose={close}
  showCancel
  cancelLabel="Close"
  options={[
    { label: 'Copy link', icon: <LinkIcon />, onPress: copyLink },
    { label: 'Send by email', icon: <MailIcon />, onPress: sendMail },
  ]}
/>
```

### iOS design in a Material app

```tsx
import { ActionSheet, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider>
    {/* Only this sheet uses the iOS design */}
    <ActionSheet design="ios" visible={visible} onClose={close} options={[{ label: 'Take photo', onPress: takePhoto }]} />
  </ThemeProvider>
);
```

### Keep the sheet open after an option press

```tsx
<ActionSheet
  visible={visible}
  onClose={close}
  closeOnOptionPress={false}
  options={[{ label: 'Toggle favorite', onPress: () => setFavorite(prev => !prev) }]}
/>
```

## Notes

- The sheet is rendered in a React Native `Modal`, it covers the whole screen and does not need a `Portal`.
- The sheet stays mounted until the exit animation finishes, so closing it by setting `visible` to `false` animates out.
- The sheet has `accessibilityViewIsModal`, the backdrop is exposed as a "Close" button and every option is a button with its disabled state.
