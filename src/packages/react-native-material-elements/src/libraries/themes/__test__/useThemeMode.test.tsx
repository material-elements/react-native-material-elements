import React from 'react';
import { useColorScheme } from 'react-native';
import { renderHook } from '@testing-library/react-native';
import { ThemeProvider } from '../V2ThemeContext';
import { ThemeContext } from '../V2ThemeContext';
import { useThemeMode } from '../hooks';
import { getThemeVersion } from '../versions';

const mockedScheme = useColorScheme as jest.Mock;

const renderMode = (wrapper?: React.ComponentType<{ children: React.ReactNode }>) =>
  renderHook(() => useThemeMode(), { wrapper }).result.current;

describe('useThemeMode', () => {
  afterEach(() => {
    mockedScheme.mockReset();
  });

  it.each(['light', 'dark'] as const)('follows the %s system color scheme when no mode is set', scheme => {
    mockedScheme.mockReturnValue(scheme);

    expect(renderMode(({ children }) => <ThemeProvider>{children}</ThemeProvider>)).toEqual({
      mode: scheme,
      isDark: scheme === 'dark',
    });
  });

  it('resolves to light when the system color scheme is unavailable', () => {
    mockedScheme.mockReturnValue(null);

    expect(renderMode(({ children }) => <ThemeProvider>{children}</ThemeProvider>)).toEqual({ mode: 'light', isDark: false });
  });

  it.each([
    ['light', 'dark'],
    ['dark', 'light'],
  ] as const)('prefers the explicit %s mode over the %s system color scheme', (mode, scheme) => {
    mockedScheme.mockReturnValue(scheme);

    expect(renderMode(({ children }) => <ThemeProvider mode={mode}>{children}</ThemeProvider>).mode).toBe(mode);
  });

  it.each(['light', 'dark'] as const)('follows the %s system color scheme outside of a ThemeProvider', scheme => {
    mockedScheme.mockReturnValue(scheme);

    expect(renderMode()).toEqual({ mode: scheme, isDark: scheme === 'dark' });
  });

  it('follows the system color scheme when the context does not define isDark', () => {
    mockedScheme.mockReturnValue('dark');
    const { light } = getThemeVersion('v1');
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ThemeContext.Provider value={{ theme: { ...light, ...getThemeVersion('v1').dimensions } }}>
        {children}
      </ThemeContext.Provider>
    );

    expect(renderMode(wrapper)).toEqual({ mode: 'dark', isDark: true });
  });
});
