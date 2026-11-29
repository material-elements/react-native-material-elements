---
'react-native-material-elements': minor
---

Accessibility, RTL and motion pass over all components: roles/states/labels and 44pt touch targets, logical `start`/`end` styles with mirrored animations in RTL, reduced-motion support via the new `useReducedMotion` hook, live-region announcements for Alert/Banner/Toast/Snackbar, and a `useThemeMode` hook. `DropDown`, `Radio` and `DatePicker` were split into smaller modules (public exports unchanged). `Portal` now closes on Android back by default and `Fab` `bottomRight`/`bottomLeft` follow the layout direction.
