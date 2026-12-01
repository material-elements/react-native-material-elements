import React from 'react';
import { renderHook } from '@testing-library/react-native';
import { createTheme, getThemeVersion, themeV2, ThemeProvider, useTheme } from '../../..';
import { ThemeVersionConfig } from '../theme';

describe('createTheme(overrides, base?)', () => {
  it('deep-merges the overrides on top of the default (v1) theme', () => {
    const base = getThemeVersion('v1');
    const theme = createTheme({
      name: 'Brand',
      light: { colors: { primary: { 500: '#111111' } } },
      dark: { colors: { primary: { 500: '#222222' } } },
      dimensions: { spacing: { xs: 99 } },
    });

    expect(theme.name).toBe('Brand');
    expect(theme.light.colors.primary).toEqual({ ...base.light.colors.primary, 500: '#111111' });
    expect(theme.dark.colors.primary['500']).toBe('#222222');
    expect(theme.light.colors.secondary).toEqual(base.light.colors.secondary);
    expect(theme.dimensions.spacing).toEqual({ ...base.dimensions.spacing, xs: 99 });
    expect(theme.dimensions.font).toEqual(base.dimensions.font);
  });

  it('keeps the base name and tokens when there are no overrides', () => {
    expect(createTheme({})).toEqual(getThemeVersion('v1'));
  });

  it('accepts a theme version as the base', () => {
    const theme = createTheme({ light: { colors: { primary: { 500: '#123456' } } } }, 'v2');

    expect(theme.name).toBe(themeV2.name);
    expect(theme.light.colors.primary['400']).toBe(themeV2.light.colors.primary['400']);
    expect(theme.light.colors.primary['500']).toBe('#123456');
    expect(theme.dimensions).toEqual(themeV2.dimensions);
  });

  it('accepts a theme as the base and never mutates it', () => {
    const first = createTheme({ light: { colors: { primary: { 500: '#AAAAAA' } } } });
    const snapshot = JSON.parse(JSON.stringify(first));
    const second = createTheme({ light: { colors: { primary: { 400: '#BBBBBB' } } } }, first);

    expect(second.light.colors.primary['500']).toBe('#AAAAAA');
    expect(second.light.colors.primary['400']).toBe('#BBBBBB');
    expect(first).toEqual(snapshot);
    expect(getThemeVersion('v1').light.colors.primary['500']).not.toBe('#AAAAAA');
  });

  it('falls back to the default theme for an unknown base version', () => {
    const theme = createTheme({}, 'v9' as never);
    expect(theme.name).toBe(getThemeVersion('v1').name);
  });

  it('is accepted by the ThemeProvider', () => {
    const theme: ThemeVersionConfig = createTheme({
      light: { colors: { primary: { 500: '#010203' } } },
      dark: { colors: { primary: { 500: '#040506' } } },
      dimensions: { spacing: { xs: 77 } },
    });
    const render = (mode: 'light' | 'dark') =>
      renderHook(() => useTheme(), {
        wrapper: ({ children }) => (
          <ThemeProvider theme={theme} mode={mode}>
            {children}
          </ThemeProvider>
        ),
      }).result.current.theme;

    expect(render('light').colors.primary['500']).toBe('#010203');
    expect(render('dark').colors.primary['500']).toBe('#040506');
    expect(render('light').spacing.xs).toBe(77);
  });

  it('lets lightTheme and dimensions take precedence over the theme prop', () => {
    const theme = createTheme({ dimensions: { spacing: { xs: 77 } } });
    const lightTheme = { colors: getThemeVersion('v3').light.colors };
    const { result } = renderHook(() => useTheme(), {
      wrapper: ({ children }) => (
        <ThemeProvider theme={theme} lightTheme={lightTheme} mode="light" dimensions={getThemeVersion('v3').dimensions}>
          {children}
        </ThemeProvider>
      ),
    });

    expect(result.current.theme.colors.primary['500']).toBe(getThemeVersion('v3').light.colors.primary['500']);
    expect(result.current.theme.spacing).toEqual(getThemeVersion('v3').dimensions.spacing);
  });
});

describe('createTheme(mode, theme, version) legacy signature', () => {
  it.each(['light', 'dark'] as const)('merges into the %s theme of the version', mode => {
    const theme = createTheme(mode, { colors: { red: { 500: '#ff0000' } } }, 'v2');
    expect(theme.colors.red['500']).toBe('#ff0000');
    expect(theme.colors.primary).toEqual(themeV2[mode].colors.primary);
  });

  it('uses the dark theme for a null mode and the default version', () => {
    const theme = createTheme(null, { colors: {} });
    expect(theme.colors.primary).toEqual(getThemeVersion('v1').dark.colors.primary);
  });
});
