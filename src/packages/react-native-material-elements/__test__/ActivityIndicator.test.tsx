import React from 'react';
import { ActivityIndicator as RnActivityIndicator, Platform, StyleSheet } from 'react-native';
import { ActivityIndicator } from '../src';
import { render, waitFor } from './test-utils';

describe('ActivityIndicator', () => {
  const mockActivityIndicatorTestId = 'mock-activity-indicator-test-id';
  const mockRef = React.createRef<RnActivityIndicator>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<ActivityIndicator />);
    await waitFor(() => {
      expect(toJSON).toBeDefined();
    });
  });

  it('should render the large size indicator', () => {
    const { getByTestId } = render(<ActivityIndicator testID={mockActivityIndicatorTestId} size="large" />);
    const indicator = getByTestId(mockActivityIndicatorTestId);
    expect(indicator.props.size).toBe('large');
  });

  it('should render the small size indicator', () => {
    const { getByTestId } = render(<ActivityIndicator testID={mockActivityIndicatorTestId} size="small" />);
    const indicator = getByTestId(mockActivityIndicatorTestId);
    expect(indicator.props.size).toBe('small');
  });

  it('should render the custom color indicator', () => {
    const { getByTestId } = render(<ActivityIndicator testID={mockActivityIndicatorTestId} color="red" />);
    const indicator = getByTestId(mockActivityIndicatorTestId);
    expect(indicator.props.color).toBe('red');
  });

  it('should forward ref to the underlying ActivityIndicator', () => {
    render(<ActivityIndicator ref={mockRef} />);
    expect(mockRef.current).not.toBeNull();
    expect(mockRef.current).toBeInstanceOf(Object);
  });

  describe('ios design', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.clearAllTimers();
      jest.useRealTimers();
      jest.restoreAllMocks();
    });

    it('should draw the 12 spoke spinner on android', () => {
      jest.replaceProperty(Platform, 'OS', 'android');
      const { getByTestId, UNSAFE_queryByType } = render(
        <ActivityIndicator design="ios" testID={mockActivityIndicatorTestId} size="large" color="red" />,
      );
      const indicator = getByTestId(mockActivityIndicatorTestId);

      expect(indicator.props.accessibilityRole).toBe('progressbar');
      expect(indicator.children).toHaveLength(12);
      expect(StyleSheet.flatten(indicator.props.style)).toEqual(expect.objectContaining({ width: 36, height: 36 }));
      expect(UNSAFE_queryByType(RnActivityIndicator)).toBeNull();
    });

    it('should hide the spokes when not animating', () => {
      jest.replaceProperty(Platform, 'OS', 'android');
      const { queryByTestId } = render(<ActivityIndicator design="ios" animating={false} testID={mockActivityIndicatorTestId} />);

      expect(queryByTestId(mockActivityIndicatorTestId)).toBeNull();
    });

    it('should use the native spinner with the system gray on iOS and follow the ThemeProvider design', () => {
      const { getByTestId } = render(<ActivityIndicator testID={mockActivityIndicatorTestId} />, {
        themeProps: { design: 'ios' },
      });

      expect(getByTestId(mockActivityIndicatorTestId).props.color).toBe('#8E8E93');
    });
  });
});

describe('ActivityIndicator accessibility', () => {
  it('should be a labelled progressbar', () => {
    const { getByTestId } = render(<ActivityIndicator testID="spinner" />);

    expect(getByTestId('spinner').props).toMatchObject({ accessibilityRole: 'progressbar', accessibilityLabel: 'Loading' });
  });

  it('should let the consumer override the label', () => {
    const { getByTestId } = render(<ActivityIndicator testID="spinner" accessibilityLabel="Saving" />);

    expect(getByTestId('spinner').props.accessibilityLabel).toBe('Saving');
  });
});
