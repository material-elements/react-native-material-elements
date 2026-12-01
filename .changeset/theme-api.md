---
'react-native-material-elements': minor
---

New theme APIs: `createTheme(overrides, base?)` deep-merges partial overrides into a theme version (the `createTheme(mode, theme, version)` signature keeps working), `createThemeFromSeed(seedColor, options?)` derives a Material You like light and dark theme (palettes and color roles) from a seed color, and `themeToTokens(theme)` exports a theme as plain JSON design tokens. `ThemeProvider` accepts a complete `theme` prop and `useThemeMode` follows the system color scheme when no mode is set, also outside of a `ThemeProvider`.
