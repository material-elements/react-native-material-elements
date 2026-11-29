import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ProgressBar } from '../src';
import { fireEvent, render } from './test-utils';

describe('ProgressBar component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<ProgressBar progress={0.2} />);
    expect(toJSON()).toMatchSnapshot();
  });

  describe('ios design', () => {
    const renderIOS = (props: React.ComponentProps<typeof ProgressBar> = {}, themeProps?: { design: 'ios' | 'material' }) => {
      const result = render(<ProgressBar testID="progress" progress={0.5} {...props} />, { themeProps });
      fireEvent(result.getByTestId('progress'), 'layout', { nativeEvent: { layout: { width: 200, height: 4 } } });
      return result;
    };
    const flat = (style: unknown) => StyleSheet.flatten(style as any);

    it('should render a thin rounded bar with the systemBlue fill', () => {
      const { getByTestId, UNSAFE_getAllByType } = renderIOS({ design: 'ios' });
      const track = UNSAFE_getAllByType(View).find(view => flat(view.props.style)?.height === 4);

      expect(flat(track?.props.style)).toEqual(expect.objectContaining({ height: 4, borderRadius: 2 }));
      expect(flat(track?.props.style).borderWidth).toBeUndefined();
      expect(flat(getByTestId('progress-progress-indicator').props.style).backgroundColor).toBe('#007AFF');
    });

    it('should keep explicit props and follow the ThemeProvider design', () => {
      const { getByTestId, UNSAFE_getAllByType } = renderIOS({ height: 8, backgroundColor: 'red' }, { design: 'ios' });
      const track = UNSAFE_getAllByType(View).find(view => flat(view.props.style)?.height === 8);

      expect(flat(track?.props.style)).toEqual(expect.objectContaining({ height: 8, borderRadius: 2 }));
      expect(flat(getByTestId('progress-progress-indicator').props.style).backgroundColor).toBe('red');
    });

    it('should let the component design win over the ThemeProvider design', () => {
      const { UNSAFE_getAllByType } = renderIOS({ design: 'material' }, { design: 'ios' });

      expect(UNSAFE_getAllByType(View).some(view => flat(view.props.style)?.height === 9)).toBe(true);
    });
  });
});

describe('ProgressBar accessibility', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should expose the progressbar role with the percentage as value', () => {
    const { getByTestId } = render(<ProgressBar testID="progress" progress={0.256} />);

    expect(getByTestId('progress').props).toMatchObject({
      accessibilityRole: 'progressbar',
      accessibilityValue: { min: 0, max: 100, now: 26 },
    });
  });

  it('should not report a value while indeterminate', () => {
    const { getByTestId } = render(<ProgressBar testID="progress" indeterminate />);

    expect(getByTestId('progress').props.accessibilityValue).toEqual({ min: 0, max: 100 });
  });

  it('should let the consumer override the accessibility value', () => {
    const { getByTestId } = render(<ProgressBar testID="progress" progress={0.5} accessibilityValue={{ text: 'Halfway' }} />);

    expect(getByTestId('progress').props.accessibilityValue).toEqual({ text: 'Halfway' });
  });
});
