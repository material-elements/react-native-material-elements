# ThemeProvider

The `ThemeProvider` provides theming to every component of the library. It lets you switch between light and dark themes, customize colors and dimensions, configure the default props of each component and choose the visual language of the whole app: the default Material look or the [iOS design](/ios-design).

Wrap your application once, near the root:

## Import

```tsx
import { ThemeProvider } from 'react-native-material-elements';
```

## Usage

```tsx
export default function App() {
  return (
    <ThemeProvider>
      <Navigation />
    </ThemeProvider>
  );
}
```

All components must be rendered inside a `ThemeProvider`, otherwise they throw an error asking you to wrap the app with it.

## Props

| Property       | Type                                   | Default       | Description                                                                                                                                       |
| -------------- | -------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`     | `ReactNode`                            | -             | **Required.** The content rendered inside the provider.                                                                                           |
| `lightTheme`   | `Pick<ThemeType, 'colors'>`            | Default light | Theme used in light mode. Create it with `createTheme('light', { … })`.                                                                           |
| `darkTheme`    | `Pick<ThemeType, 'colors'>`            | Default dark  | Theme used in dark mode. Create it with `createTheme('dark', { … })`.                                                                             |
| `mode`         | `'light' \| 'dark'`                    | Device scheme | Forces the theme mode. When omitted the device color scheme is used.                                                                              |
| `dimensions`   | `ThemeDimensions`                      | Default sizes | Font, spacing, letter spacing, line height and font weight tokens. Create it with `createThemeDimensions({ … })`.                                 |
| `components`   | `InnerPartial<ThemeComponentConfig>`   | `{}`          | Default props / styles for each component (`buttonProps`, `chipProps`, `switchProps`, …).                                                         |
| `design`       | `'material' \| 'ios'`                  | `'material'`  | Visual language of every component. A component level `design` prop takes precedence. See [Design](#design-material-vs-ios).                      |
| `themeVersion` | `'v1' \| 'v2' \| 'v3' \| 'v4' \| 'v5'` | `'v1'`        | Version of the theme (colors and size tokens). `lightTheme`, `darkTheme` and `dimensions` take precedence. See [Theme versions](/theme-versions). |

## Design: Material vs iOS

`design` selects the look of all the components at once:

```tsx
<ThemeProvider design="ios">
  <App />
</ThemeProvider>
```

- `'material'` (default): the existing Material look, nothing changes.
- `'ios'`: iOS system colors, continuous corner radii, opacity press feedback instead of the ripple, soft shadows instead of Android elevation and iOS shaped controls. It is applied on iOS **and** Android.

Individual components can opt out or in with their own prop, which always wins:

```tsx
<ThemeProvider design="ios">
  <Button label="iOS button" />
  <Button label="Material button" design="material" />
</ThemeProvider>
```

Read the [iOS design guide](/ios-design) for everything that changes and for the `useDesign`, `useIOSColors` and `getIOSShadow` helpers.

## Theme versions

`themeVersion` selects a complete theme (light and dark colors plus size tokens): `v1` default, `v2` Material You, `v3` iOS, `v4` Modern, `v5` High Contrast.

```tsx
<ThemeProvider themeVersion="v3" design="ios">
  <App />
</ThemeProvider>
```

`themeVersion` (colors and sizes) and `design` (how components are drawn) are independent. Your own `lightTheme`, `darkTheme` and `dimensions` always override the version. See [Theme versions](/theme-versions) for the palettes, the size tokens and how to customize a version.

## Creating a theme

```tsx
import { createTheme, createColorShades, createThemeDimensions, ThemeProvider } from 'react-native-material-elements';

const lightTheme = createTheme('light', {
  colors: {
    green: createColorShades({
      shades: { 400: '#000000' },
      themePropertyName: 'green',
    }),
  },
});

const darkTheme = createTheme('dark', {
  colors: {
    green: createColorShades({
      shades: { 400: '#d54d4d' },
      themePropertyName: 'green',
    }),
  },
});

const dimensions = createThemeDimensions({ spacing: { xs: 10 } });

<ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme} dimensions={dimensions}>
  <App />
</ThemeProvider>;
```

| Function                                                          | Description                                                                                     |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `createTheme(mode, theme, themeVersion?)`                         | Merges your colors with the light or dark theme of the version (default `v1`).                  |
| `createColorShades({ shades, themePropertyName, themeVersion? })` | Creates a color palette by overriding shades of an existing theme color.                        |
| `createThemeDimensions(dimensions, themeVersion?)`                | Merges your font, spacing, letter spacing, line height and font weight tokens with the version. |

## Configuring components

The `components` prop sets default props for every instance of a component, for example:

```tsx
<ThemeProvider
  components={{
    buttonProps: { square: true, disableRipple: true },
    chipProps: { square: true },
  }}>
  <App />
</ThemeProvider>
```

The available keys are documented in the **Theming** section of each component page, for example [Button](/components/button), [Chip](/components/chip), [Switch](/components/switch), [CheckBox](/components/check-box), [Radio](/components/radio), [TextField](/components/text-field), [Card](/components/card), [List](/components/list), [Divider](/components/divider), [Pagination](/components/pagination), [Badge](/components/badge) and [Text](/components/text).

## Hooks

| Hook                                                                              | Description                                                                                 |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `useTheme()`                                                                      | Returns the full theme context (`theme`, `components`, `design`, `isDark`, `themeVersion`). |
| `useThemeColorsSelector()`, `useThemeSpacingSelector()`, `useThemeFontSelector()` | Select a single part of the theme so the component only re-renders when that part changes.  |
| `useThemeVersion()`                                                               | The theme version (`v1` … `v5`) of the closest `ThemeProvider`.                             |
| `useDesign(design?)`                                                              | Resolves the design: the passed value, then the `ThemeProvider` design, then `'material'`.  |
| `useIOSColors()`                                                                  | The iOS system colors for the current light or dark mode.                                   |
