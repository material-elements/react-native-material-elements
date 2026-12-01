# Accessibility, RTL and motion

Every component follows the same rules, so an app built with the library gets them without extra work. This page lists the behavior you can rely on and what you still have to provide.

## Screen readers

| Topic            | Behavior                                                                                                                                                        |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Roles and states | Interactive components set `accessibilityRole` and `accessibilityState` (`disabled`, `selected`, `checked`, `expanded`, `busy`).                                |
| Labels           | Pass `accessibilityLabel` when the visible content is an icon only. Props you pass are spread last, so they always win over the defaults.                       |
| Live regions     | `Alert`, `Banner`, `Toast` and `Snackbar` use `accessibilityLiveRegion` and announce on iOS with [`useAnnounceForAccessibility`](#useannounceforaccessibility). |
| Touch targets    | Pressable controls are at least 44 x 44 points, even when the visual control is smaller.                                                                        |
| Overlays         | `Portal`, `Drawer`, `ActionSheet`, `BottomSheet` and `Tooltip` close on the Android hardware back button (`onRequestClose`).                                    |

You still need to label images passed as icons (`accessibilityLabel` for meaningful ones, `accessible={false}` for decorative ones) and give form fields a label.

### useAnnounceForAccessibility

```tsx
import { useAnnounceForAccessibility } from 'react-native-material-elements';

useAnnounceForAccessibility(error, Boolean(error));
```

Announces `message` to screen readers when it changes while the second argument is `true`. Android announces live region changes on its own, so the explicit announcement is limited to iOS to avoid reading the message twice.

## Right-to-left layouts

- Components use logical `start` / `end` styles (`marginStart`, `paddingEnd`, `start`, `end`) instead of `left` / `right`, so they mirror when `I18nManager.isRTL` is `true`.
- Animations that move along the x axis flip their math in RTL (sliding indicators, drawers, sliders).
- `Fab` positions `bottomRight` and `bottomLeft` follow the layout direction.
- In your own styles use the same logical properties to stay consistent.

Test an RTL layout by calling `I18nManager.forceRTL(true)` and restarting the app, or by mocking `I18nManager.isRTL` in unit tests.

## Reduced motion

All built-in animations respect the OS **Reduce Motion** setting through [`useReducedMotion`](/hooks/use-reduced-motion): the transitions are skipped or shortened. Use the same hook for your own animations.

## Color and contrast

Colors come from the theme, so light and dark mode and every `themeVersion` work. Choose `v5` (High Contrast) for the highest contrast. Read the current mode with [`useThemeMode`](/hooks/use-theme-mode).

## Testing accessibility

The repository ships a shared test helper in `__test__/helpers/a11y.ts` (`findPressablesWithoutRole`) used by `__test__/Accessibility.test.tsx` to assert that every pressable element of a component exposes an `accessibilityRole`. Add new interactive components to its list. Touch targets are enlarged with `hitSlop` from measured layout, so verify them in the e2e specs rather than in unit tests. See [CONTRIBUTING](https://github.com/material-elements/react-native-material-elements/blob/master/CONTRIBUTING.md).
