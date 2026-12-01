import merge from 'lodash/merge';
import { ThemeOverrides, ThemeVersion, ThemeVersionConfig } from './theme';
import { getThemeVersion } from './versions';

export const resolveBaseTheme = (base?: ThemeVersion | ThemeVersionConfig): ThemeVersionConfig =>
  base !== null && typeof base === 'object' ? base : getThemeVersion(base);

/**
 * Deep-merges the overrides into a copy of the base theme, the base theme is never mutated.
 */
export const buildTheme = (overrides: ThemeOverrides, base?: ThemeVersion | ThemeVersionConfig): ThemeVersionConfig =>
  merge({}, resolveBaseTheme(base), overrides);
