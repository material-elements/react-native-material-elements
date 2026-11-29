# iOS design

Every component of React Native Material Elements can render with an iOS (Apple Human Interface Guidelines) look and feel. The design is applied on **both iOS and Android**, so an Android user gets the same feel as the native iOS components.

The library ships two designs:

| Design     | Description                                                           |
| ---------- | --------------------------------------------------------------------- |
| `material` | The default look. Nothing changes if you don't opt in.                |
| `ios`      | iOS system colors, shapes, typography, shadows and press interaction. |

## Enable the iOS design

### For the whole app

Set the `design` prop on the [ThemeProvider](/components/theme-provider):

```tsx
import { ThemeProvider } from 'react-native-material-elements';

export default function App() {
  return (
    <ThemeProvider design="ios">
      <Navigation />
    </ThemeProvider>
  );
}
```

### For a single component

Every component accepts a `design` prop. The component prop **always wins** over the `ThemeProvider`, so designs can be mixed:

```tsx
<ThemeProvider design="ios">
  <Button label="iOS button" />
  <Button label="Material button" design="material" />
</ThemeProvider>
```

The resolution order is: component `design` prop → `ThemeProvider` `design` → `'material'`.

### Light and dark mode

The iOS design follows the theme mode (`mode` prop of the `ThemeProvider`, or the device color scheme) and switches between the iOS light and dark system colors.

## What changes in the iOS design

| Area           | Material design            | iOS design                                                      |
| -------------- | -------------------------- | --------------------------------------------------------------- |
| Press feedback | Ripple and scale animation | Opacity change (`0.3` while pressed), no ripple                 |
| Depth          | Android `elevation`        | Soft iOS shadows (Android `elevation` is always reset)          |
| Colors         | Theme palette              | iOS system colors (`systemBlue`, `systemGreen`, `systemRed`, …) |
| Corners        | Small radii                | Larger, continuous radii (`10` – `14`)                          |
| Typography     | Material type scale        | iOS type scale (`17` body, `13` footnote, …), system font       |
| Disabled state | Material disabled colors   | `0.4` opacity                                                   |
| Separators     | Borders and dividers       | Hairline separators in the iOS separator color                  |
| Controls       | Material shapes            | iOS shapes (switch, checkbox, segmented control, alert, …)      |

## Components

Each page documents the exact iOS behavior of the component in its **Design: Material vs iOS** section.

| Component                                                 | iOS design                                                                 |
| --------------------------------------------------------- | -------------------------------------------------------------------------- |
| [Button](/components/button)                              | Filled, tinted and plain buttons, opacity press feedback                   |
| [Switch](/components/switch)                              | 51 × 31 pill with a green active track and a white thumb with a shadow     |
| [CheckBox](/components/check-box)                         | Circular checkbox with a white tick                                        |
| [Radio](/components/radio)                                | List row with a trailing blue tick                                         |
| [TextInput](/components/text-field)                       | Rounded gray filled field, native placeholder, clear button                |
| [Text](/components/text)                                  | iOS type scale and label colors                                            |
| [SegmentedControl](/components/segmented-control)         | Gray track with a white thumb                                              |
| [Dialog](/components/dialog) / [Alert](/components/alert) | 270pt wide `UIAlertController` style alert with hairline separated actions |
| [Snackbar](/components/snackbar)                          | Rounded system banner with a soft shadow                                   |
| [AppBar](/components/app-bar)                             | Flat navigation bar, centered title and a hairline bottom border           |
| [ActivityIndicator](/components/activity-indicator)       | 12 spoke iOS spinner                                                       |
| [Card](/components/card), [List](/components/list)        | Rounded surfaces, inset grouped lists with inset hairline separators       |

The remaining components (Accordion, Avatar, Badge, Chip, Divider, DropDown, Image, Menu, Pagination, Progress, QuantityStepper, Skeleton, …) follow the same rules. See their pages for the details.

## Helpers

Everything used by the components is exported so you can build your own iOS styled components:

```tsx
import { View, Text } from 'react-native';
import { useDesign, useIOSColors, getIOSShadow, iosRadius, iosFont } from 'react-native-material-elements';

const Banner = ({ design }: { design?: 'material' | 'ios' }) => {
  const resolvedDesign = useDesign(design); // component prop > ThemeProvider > 'material'
  const colors = useIOSColors(); // iOS system colors for the current light / dark mode

  if (resolvedDesign !== 'ios') {
    return null;
  }

  return (
    <View style={[{ backgroundColor: colors.elevatedBackground, borderRadius: iosRadius.lg, padding: 16 }, getIOSShadow('md')]}>
      <Text style={{ color: colors.label, fontSize: iosFont.body }}>Hello</Text>
    </View>
  );
};
```

| Helper                 | Description                                                                                          |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `useDesign(design?)`   | Resolves the design: the passed value, otherwise the `ThemeProvider` design, otherwise `'material'`. |
| `useIOSColors()`       | Returns the iOS system colors for the current light or dark mode.                                    |
| `getIOSColors(isDark)` | Same colors without a hook.                                                                          |
| `getIOSShadow(level?)` | iOS shadow style, `level` is `'none' \| 'sm' \| 'md' \| 'lg'` (default `'sm'`).                      |
| `iosRadius`            | Corner radius tokens: `xs` 4, `sm` 8, `md` 10, `lg` 14, `xl` 20, `pill` 999.                         |
| `iosFont`              | Font size tokens: `largeTitle` 34 … `caption2` 11.                                                   |
| `IOS_PRESSED_OPACITY`  | `0.3`, opacity of a pressed control.                                                                 |
| `IOS_DISABLED_OPACITY` | `0.4`, opacity of a disabled control.                                                                |

## Platform notes

The iOS design uses its own iOS system colors. To also move the rest of the app (backgrounds, text, custom components that read the theme) to the iOS palette, combine it with [`themeVersion="v3"`](/theme-versions):

```tsx
<ThemeProvider design="ios" themeVersion="v3">
  <App />
</ThemeProvider>
```

- **Fonts:** Android doesn't ship the San Francisco font, the system font (Roboto) is used there. Load a custom font and pass it through the `style` of the components if you need an identical typeface.
- **Shadows:** on Android the iOS shadow is drawn with `boxShadow`, which requires the React Native **New Architecture** (React Native 0.76+). Without it Android shows no shadow instead of a Material elevation.
- **`appAlert` on Android:** iOS always shows the native `UIAlertController`. To show the iOS alert style on Android as well, mount `<AppAlertHost />` once near the root of the app, inside the `ThemeProvider`:

  ```tsx
  <ThemeProvider design="ios">
    <AppAlertHost />
    <App />
  </ThemeProvider>
  ```

- **Customization still works:** `style`, `sx` and the `components` config of the `ThemeProvider` are applied on top of the iOS defaults.
