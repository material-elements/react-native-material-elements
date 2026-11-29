# Theme versions

The library ships several ready made themes. A **theme version** is a complete set of light and dark colors **and** size tokens (font sizes, spacing, letter spacing, line height and font weight). Pick one with the `themeVersion` prop of the [ThemeProvider](/components/theme-provider).

```tsx
import { ThemeProvider } from 'react-native-material-elements';

<ThemeProvider themeVersion="v3">
  <App />
</ThemeProvider>;
```

If you don't pass `themeVersion`, `v1` (the default theme) is used, so existing apps are not affected.

## Available versions

| Version | Name          | Description                                                                                                        |
| ------- | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| `v1`    | Default       | The original theme.                                                                                                |
| `v2`    | Material You  | Material 3 tonal palettes, `500` is the M3 primary role. M3 type scale and a 4dp spacing grid.                     |
| `v3`    | iOS           | iOS system colors and system grays, `500` is the system color. iOS Dynamic Type scale. Pairs with the iOS design.  |
| `v4`    | Modern        | Flat, neutral palette with slate grays, tight headings and generous whitespace.                                    |
| `v5`    | High Contrast | `500` shades reach WCAG AA (4.5:1) and `600` and darker reach AAA (7:1) on white. Larger text and heavier weights. |

### Main colors (the `500` shade, light theme)

| Palette (variant)  | `v1`      | `v2`      | `v3`      | `v4`      | `v5`      |
| ------------------ | --------- | --------- | --------- | --------- | --------- |
| `primary`          | `#F44336` | `#6750A4` | `#007AFF` | `#4F46E5` | `#0033A0` |
| `secondary`        | `#1890FF` | `#625B71` | `#5856D6` | `#0EA5E9` | `#5B00A8` |
| `accent`           | `#E91E63` | `#7D5260` | `#FF2D55` | `#EC4899` | `#A30043` |
| `red` (error)      | `#F44336` | `#B4271F` | `#FF3B30` | `#EF4444` | `#B00020` |
| `green` (success)  | `#4CAF50` | `#1B6D24` | `#34C759` | `#22C55E` | `#0B5D1E` |
| `yellow` (warning) | `#FFEB3B` | `#F4AB00` | `#FFCC00` | `#EAB308` | `#FFD400` |
| `lightBlue` (info) | `#03A9F4` | `#006494` | `#5AC8FA` | `#38BDF8` | `#00577A` |

Every version defines all palettes (`primary`, `secondary`, `accent`, `gray`, `white`, `red`, `green`, `yellow`, `lightBlue`, `orange`, `amber`, `teal`, `pink`, `blueGrey`) with the shades `50` to `900`. The remaining decorative palettes (`brown`, `lime`, `cyan`, …) are shared with `v1`.

### Size tokens

| Token                       | `v1` | `v2` | `v3` | `v4` | `v5` |
| --------------------------- | ---- | ---- | ---- | ---- | ---- |
| `font['text-xs']`           | 12   | 12   | 13   | 12   | 14   |
| `font['text-md']`           | 16   | 16   | 17   | 16   | 18   |
| `font['text-xl']`           | 22   | 24   | 22   | 20   | 24   |
| `spacing.md`                | 10   | 12   | 12   | 12   | 12   |
| `spacing.lg`                | 15   | 16   | 16   | 16   | 20   |
| `fontWeight['font-normal']` | 400  | 400  | 400  | 400  | 500  |

The size tokens are read with the `useThemeDimensions()` hook and through the `sx` style props.

## Light and dark mode

Every version has a dark theme. It is created from the light theme by reversing the shades of every palette (`50` ↔ `900`, `100` ↔ `800`, …), exactly like the default theme, so components keep working in both modes. The mode follows the device color scheme, or the `mode` prop:

```tsx
<ThemeProvider themeVersion="v2" mode="dark">
  <App />
</ThemeProvider>
```

## Customizing a version

`lightTheme`, `darkTheme` and `dimensions` always take precedence over the selected version. The helpers accept the version as the last argument so your overrides are merged into the right base theme:

```tsx
import { ThemeProvider, createTheme, createThemeDimensions, createColorShades } from 'react-native-material-elements';

const lightTheme = createTheme(
  'light',
  {
    colors: {
      // change one shade of the v2 primary palette
      primary: createColorShades({ shades: { 500: '#6200EE' }, themePropertyName: 'primary', themeVersion: 'v2' }),
    },
  },
  'v2',
);

const darkTheme = createTheme('dark', { colors: {} }, 'v2');
const dimensions = createThemeDimensions({ spacing: { md: 14 } }, 'v2');

<ThemeProvider themeVersion="v2" lightTheme={lightTheme} darkTheme={darkTheme} dimensions={dimensions}>
  <App />
</ThemeProvider>;
```

| Helper                                                            | Description                                                     |
| ----------------------------------------------------------------- | --------------------------------------------------------------- |
| `createTheme(mode, theme, themeVersion?)`                         | Merges your colors into the light or dark theme of the version. |
| `createThemeDimensions(dimensions, themeVersion?)`                | Merges your size tokens into the dimensions of the version.     |
| `createColorShades({ shades, themePropertyName, themeVersion? })` | Overrides shades of a palette of the version.                   |

## Using a version without the provider

All versions are exported so they can be inspected or reused:

```tsx
import { themeVersions, getThemeVersion, themeV3, useThemeVersion } from 'react-native-material-elements';

themeVersions.v3.light.colors.primary[500]; // '#007AFF'
getThemeVersion('v5').dimensions.font['text-md']; // 18

const version = useThemeVersion(); // 'v1' … 'v5', the version of the closest ThemeProvider
```

| Export                      | Description                                                                                    |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `themeVersions`             | `Record<ThemeVersion, { name, light, dark, dimensions }>` with every version.                  |
| `getThemeVersion(version?)` | Returns a version config, `v1` for a missing or unknown version.                               |
| `themeV2` … `themeV5`       | The individual version configs.                                                                |
| `createDarkTheme(light)`    | Creates a dark theme from a light theme by reversing the shades. Use it for your own versions. |
| `useThemeVersion()`         | The theme version of the closest `ThemeProvider`.                                              |

## Theme version vs design

`themeVersion` controls **colors and size tokens**, [`design`](/ios-design) controls **how the components are drawn** (`material` or `ios`). They are independent and can be combined:

```tsx
// iOS system palette + iOS components
<ThemeProvider themeVersion="v3" design="ios">
  <App />
</ThemeProvider>

// Material You palette + Material components
<ThemeProvider themeVersion="v2">
  <App />
</ThemeProvider>

// Accessible palette, any design
<ThemeProvider themeVersion="v5" design="ios">
  <App />
</ThemeProvider>
```

The `ios` design uses the iOS system colors for most of its surfaces and text, `themeVersion="v3"` makes the rest of the app (Box backgrounds, `Text` in the material design, custom components that use the theme colors) match.
