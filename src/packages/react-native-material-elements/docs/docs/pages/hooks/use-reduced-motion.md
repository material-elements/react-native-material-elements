# useReducedMotion

Returns `true` when the user enabled **Reduce Motion** in the OS accessibility settings and updates when it changes.

```tsx
const reduceMotion = useReducedMotion();

Animated.timing(value, { toValue: 1, duration: reduceMotion ? 0 : 250, useNativeDriver: true }).start();
```

All built-in components already use it for their animations.
