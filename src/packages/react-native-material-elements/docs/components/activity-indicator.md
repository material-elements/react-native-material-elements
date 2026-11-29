# ActivityIndicator Component

The `ActivityIndicator` component displays a loading indicator in your React Native application.

## Props

The `ActivityIndicator` component accepts all props from the React Native `ActivityIndicator` component, in addition to the following props:

- `size?: 'small' | 'large'` - Size of the indicator (default: 'small').
- `color?: string` - Color of the indicator (default: system default).
- `design?: 'material' | 'ios'` - Visual design of the indicator (default: the `ThemeProvider` `design`, then `'material'`). The component prop wins.

## iOS design

With `design="ios"` (or `<ThemeProvider design="ios">`) the indicator is the iOS spinner: the native one on iOS, a drawn 12-spoke animated spinner (system gray by default) on Android. See the [full documentation](../docs/pages/components/activity-indicator.md#design-material-vs-ios) for details.

## Examples

```tsx
import React from 'react';
import { Box, ActivityIndicator } from 'react-native-material-elements/src';

export const Ex1: React.FC = () => {
  return (
    <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="small" />
    </Box>
  );
};
```
