import React from 'react';
import { renderHook } from '@testing-library/react-native';
import {
  createColorShades,
  createTheme,
  createThemeDimensions,
  getThemeVersion,
  themeVersions,
  useDesign,
  useTheme,
  useThemeMode,
  useThemeVersion,
} from '../src';
import { ThemeVersion } from '../src/libraries/types';
import { ThemeWrapper } from './test-utils';

const versions = Object.keys(themeVersions) as ThemeVersion[];
const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(index => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (first: string, second: string) => {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

const renderVersion = (props: Partial<React.ComponentProps<typeof ThemeWrapper>> = {}) =>
  renderHook(() => ({ theme: useTheme(), version: useThemeVersion(), design: useDesign() }), {
    wrapper: ({ children }) => (
      <ThemeWrapper mode="light" {...props}>
        {children}
      </ThemeWrapper>
    ),
  }).result.current;

describe('theme versions', () => {
  it('should provide the v1 theme by default', () => {
    const { theme, version } = renderVersion();
    expect(version).toBe('v1');
    expect(theme.theme.colors).toEqual(themeVersions.v1.light.colors);
    expect(theme.theme.spacing).toEqual(themeVersions.v1.dimensions.spacing);
  });

  it.each(versions)('%s should define every palette with all the shades', version => {
    const { light, dark, dimensions, name } = themeVersions[version];
    expect(name).toBeTruthy();

    Object.keys(themeVersions.v1.light.colors).forEach(palette => {
      expect(Object.keys(light.colors[palette as keyof typeof light.colors])).toEqual(shades);
      expect(Object.keys(dark.colors[palette as keyof typeof dark.colors])).toEqual(shades);
    });
    expect(Object.keys(dimensions)).toEqual(Object.keys(themeVersions.v1.dimensions));
    Object.entries(themeVersions.v1.dimensions).forEach(([group, tokens]) => {
      expect(Object.keys(dimensions[group as keyof typeof dimensions])).toEqual(Object.keys(tokens));
    });
  });

  it.each(versions)('%s dark theme should reverse the shades of the light theme', version => {
    const { light, dark } = themeVersions[version];
    expect(dark.colors.primary[50]).toBe(light.colors.primary[900]);
    expect(dark.colors.gray[200]).toBe(light.colors.gray[700]);
    expect(dark.colors.white[900]).toBe(light.colors.white[50]);
  });

  it.each(versions.filter(version => version !== 'v1'))('%s should differ from v1', version => {
    expect(themeVersions[version].light.colors.primary).not.toEqual(themeVersions.v1.light.colors.primary);
    expect(themeVersions[version].dimensions.font).not.toEqual(themeVersions.v1.dimensions.font);
  });

  it.each(versions)('ThemeProvider themeVersion="%s" should provide the version colors and dimensions', version => {
    const light = renderVersion({ themeVersion: version, mode: 'light' });
    const dark = renderVersion({ themeVersion: version, mode: 'dark' });

    expect(light.version).toBe(version);
    expect(light.theme.theme.colors).toEqual(themeVersions[version].light.colors);
    expect(dark.theme.theme.colors).toEqual(themeVersions[version].dark.colors);
    expect(light.theme.theme.font).toEqual(themeVersions[version].dimensions.font);
    expect(light.theme.themeVersion).toBe(version);
  });

  it('should let lightTheme, darkTheme and dimensions override the version', () => {
    const lightTheme = createTheme('light', { colors: { primary: { 500: '#123456' } } }, 'v2');
    const dimensions = createThemeDimensions({ spacing: { xs: 99 } }, 'v2');
    const { theme } = renderVersion({ themeVersion: 'v2', lightTheme, dimensions });

    expect(theme.theme.colors.primary[500]).toBe('#123456');
    expect(theme.theme.colors.primary[400]).toBe(themeVersions.v2.light.colors.primary[400]);
    expect(theme.theme.spacing.xs).toBe(99);
    expect(theme.theme.spacing.sm).toBe(themeVersions.v2.dimensions.spacing.sm);
  });

  it('should keep the theme version independent of the design', () => {
    const { design, version } = renderVersion({ themeVersion: 'v3', design: 'ios' });
    expect(version).toBe('v3');
    expect(design).toBe('ios');
  });

  it('should fall back to v1 for an unknown version', () => {
    expect(getThemeVersion('v99' as ThemeVersion)).toBe(themeVersions.v1);
    expect(getThemeVersion()).toBe(themeVersions.v1);
  });

  describe('theme helpers', () => {
    it('createTheme should merge into the given version', () => {
      const dark = createTheme('dark', { colors: { green: { 500: '#00ff00' } } }, 'v3');
      expect(dark.colors.green[500]).toBe('#00ff00');
      expect(dark.colors.primary).toEqual(themeVersions.v3.dark.colors.primary);
      expect(createTheme('light', { colors: {} }).colors.primary).toEqual(themeVersions.v1.light.colors.primary);
    });

    it('createThemeDimensions should merge into the given version', () => {
      expect(createThemeDimensions({ font: { 'text-md': 1 } }, 'v5').font['text-sm']).toBe(
        themeVersions.v5.dimensions.font['text-sm'],
      );
      expect(createThemeDimensions({}).font).toEqual(themeVersions.v1.dimensions.font);
    });

    it('createColorShades should base the shades on the given version', () => {
      const colors = createColorShades({ shades: { 400: '#000000' }, themePropertyName: 'primary', themeVersion: 'v4' });
      expect(colors[500]).toBe(themeVersions.v4.light.colors.primary[500]);
      expect(colors[400]).toBe('#000000');
    });
  });

  describe('v2 Material You', () => {
    it('should use the Material 3 primary color as the 500 shade', () => {
      expect(themeVersions.v2.light.colors.primary[500]).toBe('#6750A4');
    });
  });

  describe('v3 iOS', () => {
    it('should use the iOS system colors as the 500 shade', () => {
      const { colors } = themeVersions.v3.light;
      expect(colors.primary[500]).toBe('#007AFF');
      expect(colors.red[500]).toBe('#FF3B30');
      expect(colors.green[500]).toBe('#34C759');
      expect(colors.gray[500]).toBe('#8E8E93');
    });
  });

  describe('v5 High contrast', () => {
    const { colors } = themeVersions.v5.light;
    const textPalettes = ['primary', 'secondary', 'accent', 'red', 'green', 'lightBlue', 'blueGrey', 'gray'] as const;

    it.each(textPalettes)('%s 500 should reach WCAG AA on white', palette => {
      expect(contrast(colors[palette][500], '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    });

    it.each(textPalettes)('%s 600 and darker should reach WCAG AAA on white', palette => {
      (['600', '700', '800', '900'] as const).forEach(shade => {
        expect(contrast(colors[palette][shade], '#FFFFFF')).toBeGreaterThanOrEqual(7);
      });
    });

    it('should use black text on the bright warning color', () => {
      expect(contrast(colors.yellow[500], colors.gray[900])).toBeGreaterThanOrEqual(7);
    });
  });
});

describe('useThemeMode', () => {
  it.each(['light', 'dark'] as const)('reports the forced %s mode', mode => {
    const { result } = renderHook(() => useThemeMode(), {
      wrapper: ({ children }) => <ThemeWrapper mode={mode}>{children}</ThemeWrapper>,
    });

    expect(result.current).toEqual({ mode, isDark: mode === 'dark' });
  });
});
