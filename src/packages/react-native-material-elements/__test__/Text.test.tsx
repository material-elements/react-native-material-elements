import { render as testingRenderer, waitFor } from '@testing-library/react-native';
import React from 'react';
import { Text as RnText, StyleSheet } from 'react-native';
import { FormHelperText, red, secondary, Text, ThemeProvider } from '../src';
import { TextVariation, TextVariationThemeConfig } from '../src/components/types';
import { render } from './test-utils';

describe('Text Component', () => {
  const mockTestId = 'text_mock_id';

  const themeVariants: TextVariationThemeConfig = {
    body1: { fontSize: 20 },
    body2: { fontSize: 18 },
    h1: { fontSize: 17 },
    h2: { fontSize: 16 },
    h3: { fontSize: 15 },
    h4: { fontSize: 14 },
    h5: { fontSize: 14 },
    h6: { fontSize: 13 },
  };

  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.clearAllMocks();
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('should match the snapshot with default props', async () => {
    const { toJSON } = render(<Text>Mock</Text>);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should apply the sx styles', () => {
    const { getByTestId } = render(
      <Text sx={{ color: 'red', size: 20, weight: '400' }} testID={mockTestId}>
        Mock
      </Text>,
    );

    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual('red');
    expect(flattenedStyle.fontSize).toEqual(20);
    expect(flattenedStyle.fontWeight).toEqual('400');
  });

  it('should render the disabled text when passed the disabled prop', () => {
    const { getByTestId } = render(
      <Text disabled testID={mockTestId}>
        Mock
      </Text>,
    );

    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.opacity).toEqual(0.3);
  });

  it('truncates text when maxLength is provided', () => {
    const { getByText } = render(<Text maxLength={5}>Sample Text</Text>);
    expect(getByText('Sampl...')).toBeTruthy();
  });

  it('applies correct variation styles', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} variation="body1">
        Body1 Text
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.fontSize).toEqual(24);
  });

  it('applies active state', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} isActive activeColor="green">
        Active Text
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual('green');
  });

  it('applies error state', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} error>
        Error Text
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual(red[600]);
  });

  it('applies light mode', () => {
    const { getByText } = render(<Text mode="light">Light Mode Text</Text>);
    const text = getByText('Light Mode Text');
    expect(text.props.style).toEqual({ color: 'white' });
  });

  it('applies custom styles via sx prop', () => {
    const customStyles = { size: 30, color: 'purple' };
    const { getByTestId } = render(
      <Text testID={mockTestId} sx={customStyles}>
        Custom Style Text
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.fontSize).toEqual(30);
    expect(flattenedStyle.color).toEqual('purple');
  });

  it('should apply the isActive prop', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} isActive>
        is active
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual(secondary[200]);
  });

  it('should apply the spacing bottom styles when passed the gutter prop', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} gutterBottom>
        gutter
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.marginBottom).toEqual(10);
  });

  it('should override the gutter style when passed the custom spacing styles', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} gutterBottom sx={{ mb: 20 }}>
        gutter
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.marginBottom).toEqual(20);
  });

  it('should able to adjust the gutter spacing', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} gutterBottom gutterBottomSpace={20}>
        gutter
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.marginBottom).toEqual(20);
  });

  it('should override the default active color when passed the custom styles', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} isActive sx={{ color: 'red' }}>
        gutter
      </Text>,
    );
    const text = getByTestId(mockTestId);
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual('red');
  });

  it('attaches the ref to the Text component', () => {
    const ref = React.createRef<RnText>();
    const { getByTestId } = render(
      <Text testID={mockTestId} ref={ref}>
        Text with ref
      </Text>,
    );

    expect(getByTestId(mockTestId)).toBeTruthy();
    expect(ref.current).toBeTruthy();
    expect(ref.current?.props.children).toBe('Text with ref');
  });

  it('should apply the custom text color', () => {
    const { getByTestId } = render(
      <Text testID={mockTestId} color={'red'}>
        Text with custom color value
      </Text>,
    );

    const text = getByTestId(mockTestId);
    expect(text).toBeTruthy();
    const flattenedStyle = StyleSheet.flatten(text.props.style);
    expect(flattenedStyle.color).toEqual('red');
  });

  it('should throw an error when using the maxLength prop with a non-string value', () => {
    let caughtError: Error | null = null;

    try {
      render(
        <Text maxLength={10}>
          <></>
        </Text>,
      );
    } catch (error: any) {
      caughtError = error;
    }

    expect(caughtError).not.toBeNull();
    expect(caughtError?.message).toContain('maxLength props must be used with string');
  });

  it('should apply the gutterBottomSpace property from theme provider', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { gutterBottomSpace: 20 } }}>
        <Text testID={mockTestId} gutterBottom>
          Mock label
        </Text>
      </ThemeProvider>,
    );
    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ marginBottom: 20 }));
  });

  it('should override the root gutterBottomSpace property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { gutterBottomSpace: 20 } }}>
        <Text testID={mockTestId} gutterBottom overrideRootGutterBottomConfig gutterBottomSpace={10}>
          Mock label
        </Text>
      </ThemeProvider>,
    );
    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ marginBottom: 10 }));
  });

  it('should apply the maxLength property from theme provider', () => {
    const { getByText } = testingRenderer(
      <ThemeProvider components={{ textProps: { maxLength: 10 } }}>
        <Text>Sample Text</Text>
      </ThemeProvider>,
    );
    expect(getByText('Sample Tex...')).toBeTruthy();
  });

  it('should override the root maxLength property', () => {
    const { getByText } = testingRenderer(
      <ThemeProvider components={{ textProps: { maxLength: 10 } }}>
        <Text maxLength={5}>Sample Text</Text>
      </ThemeProvider>,
    );
    expect(getByText('Sampl...')).toBeTruthy();
  });

  it('should apply the root errorColor property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { errorColor: 'green' } }}>
        <Text testID={mockTestId} error>
          Sample Text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'green' }));
  });

  it('should override the root errorColor property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { errorColor: 'green' } }}>
        <Text testID={mockTestId} error errorColor={'red'}>
          Sample Text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should apply the root activeColor property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { activeColor: 'green' } }}>
        <Text testID={mockTestId} isActive>
          Sample Text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'green' }));
  });

  it('should override the root activeColor property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { activeColor: 'green' } }}>
        <Text testID={mockTestId} isActive activeColor={'red'}>
          Sample Text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should apply the root color property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { color: 'green' } }}>
        <Text testID={mockTestId}>Sample Text</Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'green' }));
  });

  it('should override the root color property', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider components={{ textProps: { color: 'green' } }}>
        <Text testID={mockTestId} color={'red'}>
          Sample Text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should apply the root styles', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider
        components={{
          textProps: {
            style: {
              fontSize: 20,
              fontWeight: 'bold',
            },
          },
        }}>
        <Text testID={mockTestId}>Sample text</Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(
      expect.objectContaining({
        fontSize: 20,
        fontWeight: 'bold',
      }),
    );
  });

  it('should merge the root styles and component styles', () => {
    const { getByTestId } = testingRenderer(
      <ThemeProvider
        components={{
          textProps: {
            style: {
              fontSize: 20,
              fontWeight: 'bold',
            },
          },
        }}>
        <Text testID={mockTestId} style={{ color: 'green' }}>
          Sample text
        </Text>
      </ThemeProvider>,
    );

    const text = getByTestId(mockTestId);
    expect(text.props.style).toEqual(
      expect.objectContaining({
        fontSize: 20,
        fontWeight: 'bold',
        color: 'green',
      }),
    );
  });

  Object.entries(themeVariants).forEach(([variant, expectedStyle]) => {
    it(`should apply the '${variant}' text theme variant`, () => {
      const { getByTestId } = render(
        <ThemeProvider
          components={{
            textProps: themeVariants,
          }}>
          <Text testID={mockTestId} variation={variant as TextVariation}>
            Sample text
          </Text>
        </ThemeProvider>,
      );
      const textElement = getByTestId(mockTestId);
      expect(textElement.props.style).toEqual(expect.objectContaining(expectedStyle));
    });
  });
});

describe('FormHelperText component', () => {
  it('should render correct', () => {
    const { toJSON } = render(<FormHelperText>Hello</FormHelperText>);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the iOS footnote with the secondary label color in the ios design', () => {
    const { getByText } = render(<FormHelperText design="ios">Hello</FormHelperText>);
    expect(getByText('Hello').props.style).toEqual(expect.objectContaining({ fontSize: 13, color: 'rgba(60,60,67,0.6)' }));
  });
});

describe('Text component ios design', () => {
  it('should use the iOS type scale and label color', () => {
    const { getByText } = render(
      <Text design="ios" variation="h4">
        Headline
      </Text>,
    );
    expect(getByText('Headline').props.style).toEqual(
      expect.objectContaining({ fontSize: 17, fontWeight: '600', lineHeight: 22, color: '#000000' }),
    );
  });

  it('should use iOS system colors for the error, active and disabled states', () => {
    const { getByText } = render(
      <>
        <Text design="ios" error>
          error
        </Text>
        <Text design="ios" isActive>
          active
        </Text>
        <Text design="ios" disabled>
          disabled
        </Text>
      </>,
    );
    expect(getByText('error').props.style).toEqual(expect.objectContaining({ color: '#FF3B30' }));
    expect(getByText('active').props.style).toEqual(expect.objectContaining({ color: '#007AFF' }));
    expect(getByText('disabled').props.style).toEqual(expect.objectContaining({ opacity: 0.4 }));
  });

  it('should still apply the user color and style on top of the iOS defaults', () => {
    const { getByText } = render(
      <Text design="ios" variation="h1" color="red" style={{ fontSize: 40 }}>
        custom
      </Text>,
    );
    const style = StyleSheet.flatten(getByText('custom').props.style);
    expect(style).toEqual(expect.objectContaining({ color: 'red', fontSize: 40, fontWeight: '700' }));
  });

  it('should resolve the design from the ThemeProvider and let the prop win', () => {
    const { getByText } = render(
      <>
        <Text variation="body1">themed</Text>
        <Text design="material" variation="body1">
          material
        </Text>
      </>,
      { themeProps: { design: 'ios' } },
    );
    expect(getByText('themed').props.style).toEqual(expect.objectContaining({ fontSize: 17, fontWeight: '400' }));
    expect(getByText('material').props.style).not.toEqual(expect.objectContaining({ fontWeight: '400' }));
  });
});

describe('Text accessibility', () => {
  it('should expose the h1 and h2 variations as headers and let the consumer override the role', () => {
    const { getByText } = render(
      <>
        <Text variation="h1">Title</Text>
        <Text variation="h2" accessibilityRole="text">
          Sub
        </Text>
        <Text variation="body1">Body</Text>
      </>,
    );

    expect(getByText('Title').props.accessibilityRole).toBe('header');
    expect(getByText('Sub').props.accessibilityRole).toBe('text');
    expect(getByText('Body').props.accessibilityRole).toBeUndefined();
  });

  it('should announce the error helper text through a live region', () => {
    const { getByText } = render(<FormHelperText error>Required</FormHelperText>);

    expect(getByText('Required').props.accessibilityLiveRegion).toBe('assertive');
  });
});
