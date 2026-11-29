import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import { gray, Skeleton } from '../src';
import { render } from './test-utils';

describe('Skeleton component', () => {
  let colorSchemeSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    colorSchemeSpy = jest.spyOn(require('react-native'), 'useColorScheme');
  });

  afterEach(() => {
    jest.clearAllMocks();
    colorSchemeSpy.mockRestore();
  });

  it('renders with default background in light mode', () => {
    colorSchemeSpy.mockReturnValue('light');
    const { getByTestId } = render(<Skeleton testID="skeleton" />);
    const skeleton = getByTestId('skeleton');
    expect(skeleton.props.style.backgroundColor).toBe(gray[400]);
  });

  it('renders with default background in dark mode', () => {
    colorSchemeSpy.mockReturnValue('dark');
    const { getByTestId } = render(<Skeleton testID="skeleton" />);
    const skeleton = getByTestId('skeleton');
    expect(skeleton.props.style.backgroundColor).toBe(gray[800]);
  });

  it('uses the custom backgroundColor when provided', () => {
    colorSchemeSpy.mockReturnValue('light');
    const { getByTestId } = render(<Skeleton testID="skeleton" backgroundColor="red" />);
    const skeleton = getByTestId('skeleton');
    expect(skeleton.props.style.backgroundColor).toBe('red');
  });

  it('starts shimmer animation on mount', () => {
    const loopSpy = jest.spyOn(Animated, 'loop');
    render(<Skeleton testID="skeleton" />);
    expect(loopSpy).toHaveBeenCalled();
  });

  it('should render the iOS gray fill with soft rounded corners in the ios design', () => {
    const { getByTestId } = render(<Skeleton testID="skeleton" design="ios" style={{ height: 20 }} />);

    expect(StyleSheet.flatten(getByTestId('skeleton').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: expect.stringMatching(/^#(E5E5EA|2C2C2E)$/), borderRadius: 8, height: 20 }),
    );
  });

  it('should follow the ThemeProvider design and keep a custom background', () => {
    const { getByTestId } = render(<Skeleton testID="skeleton" backgroundColor="red" />, { themeProps: { design: 'ios' } });

    expect(StyleSheet.flatten(getByTestId('skeleton').props.style)).toEqual(
      expect.objectContaining({ backgroundColor: 'red', borderRadius: 8 }),
    );
  });

  it('should keep the material fill when the component design is material', () => {
    const { getByTestId } = render(<Skeleton testID="skeleton" design="material" />, { themeProps: { design: 'ios' } });

    expect(StyleSheet.flatten(getByTestId('skeleton').props.style).borderRadius).toBeUndefined();
  });
});
