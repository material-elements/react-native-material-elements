import type { ReactTestInstance } from 'react-test-renderer';

const isPressable = (node: ReactTestInstance) =>
  typeof node.type === 'string' &&
  (typeof node.props.onClick === 'function' || typeof node.props.onResponderRelease === 'function');

export const getPressables = (root: ReactTestInstance) => root.findAll(isPressable);

/** Pressable host elements that expose no `accessibilityRole`, described for readable failures. */
export const findPressablesWithoutRole = (root: ReactTestInstance) =>
  getPressables(root)
    .filter(node => !node.props.accessibilityRole && !node.props.role)
    .map(node => node.props.testID ?? String(node.type));
