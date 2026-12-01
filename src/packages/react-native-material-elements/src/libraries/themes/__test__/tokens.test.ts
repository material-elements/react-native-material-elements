import { createTheme } from '../V2ThemeContext';
import { createThemeFromSeed } from '../seedTheme';
import { themeToTokens } from '../tokens';
import { getThemeVersion, themeVersions } from '../versions';

describe('themeToTokens', () => {
  it.each(Object.keys(themeVersions) as (keyof typeof themeVersions)[])('exports the %s version as plain JSON', version => {
    const tokens = themeToTokens(version);
    const config = getThemeVersion(version);

    expect(JSON.parse(JSON.stringify(tokens))).toEqual(tokens);
    expect(tokens).toEqual({
      name: config.name,
      colors: { light: config.light.colors, dark: config.dark.colors },
      dimensions: config.dimensions,
    });
    expect(tokens).not.toHaveProperty('roles');
  });

  it('does not share references with the theme', () => {
    const tokens = themeToTokens('v1');
    tokens.colors.light.primary['500'] = '#000001';
    tokens.dimensions.spacing.xs = 12345;

    expect(getThemeVersion('v1').light.colors.primary['500']).not.toBe('#000001');
    expect(getThemeVersion('v1').dimensions.spacing.xs).not.toBe(12345);
  });

  it('exports a theme created with createTheme', () => {
    const tokens = themeToTokens(createTheme({ name: 'Brand', light: { colors: { primary: { 500: '#101010' } } } }));

    expect(tokens.name).toBe('Brand');
    expect(tokens.colors.light.primary['500']).toBe('#101010');
  });

  it('includes the color roles of a seed theme', () => {
    const theme = createThemeFromSeed('#0061A4');
    const tokens = themeToTokens(theme);

    expect(tokens.roles).toEqual(theme.roles);
    expect(tokens).not.toHaveProperty('seed');
    expect(JSON.parse(JSON.stringify(tokens))).toEqual(tokens);
  });

  it('falls back to the default theme for an unknown version', () => {
    expect(themeToTokens('v9' as never).name).toBe(getThemeVersion('v1').name);
  });
});
