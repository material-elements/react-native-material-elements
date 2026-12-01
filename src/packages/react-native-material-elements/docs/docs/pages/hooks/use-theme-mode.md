# useThemeMode

Returns the resolved color mode: the `mode` prop of the `ThemeProvider`, otherwise the device color scheme (`useColorScheme`), so it updates live when the user switches the system appearance.

```tsx
const { mode, isDark } = useThemeMode(); // { mode: 'dark', isDark: true }
```

| Situation                                       | Result                                                |
| ----------------------------------------------- | ----------------------------------------------------- |
| `ThemeProvider` with `mode="light"` or `"dark"` | The explicit mode, the system color scheme is ignored |
| `ThemeProvider` without `mode`                  | The system color scheme                               |
| No `ThemeProvider` above the component          | The system color scheme                               |
| The system color scheme is unknown (`null`)     | `light`                                               |
