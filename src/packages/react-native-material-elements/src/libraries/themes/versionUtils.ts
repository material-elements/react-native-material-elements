import { ColorShades, Theme } from './theme';

const SHADE_KEYS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;

/**
 * Creates the dark variant of a light theme by reversing the shades of every palette (50 <-> 900, 100 <-> 800, ...),
 * the same rule used by the default (v1) dark theme.
 */
export const createDarkTheme = (light: Theme): Theme => {
  const dark: Record<string, ColorShades> = {};

  (Object.keys(light) as (keyof Theme)[]).forEach(name => {
    const palette = light[name];
    const reversed = {} as ColorShades;

    SHADE_KEYS.forEach((shade, index) => {
      reversed[shade] = palette[SHADE_KEYS[SHADE_KEYS.length - 1 - index]];
    });

    dark[name] = reversed;
  });

  return dark as Theme;
};
