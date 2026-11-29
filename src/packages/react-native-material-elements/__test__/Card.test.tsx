import { fireEvent, render as testRenderer, waitFor } from '@testing-library/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, CardAction, CardContent, CardHeader, CardMedia, getIOSColors, gray, iosRadius, Text, ThemeProvider } from '../src';
import { render } from './test-utils';

describe('Card Component', () => {
  const mockCardTestId = 'card-test-id';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<Card />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward ref correctly', () => {
    render(<Card ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should apply the sx styles correctly', () => {
    const mockSx = { bg: 'red' };
    const { getByTestId } = render(<Card sx={mockSx} testID={mockCardTestId} />);

    const card = getByTestId(mockCardTestId);
    const flattenedStyle = StyleSheet.flatten(card.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should apply the card variant (outlined)', () => {
    const { getByTestId } = render(<Card variation="outlined" testID={mockCardTestId} />);

    const card = getByTestId(mockCardTestId);
    const flattenedStyle = StyleSheet.flatten(card.props.style);
    expect(flattenedStyle.borderWidth).toEqual(0.5);
    expect(flattenedStyle.borderColor).toEqual(gray[500]);
  });

  it('should apply the root style', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ cardProps: { style: { backgroundColor: 'red' } } }}>
        <Card variation="outlined" testID={mockCardTestId} />
      </ThemeProvider>,
    );
    const card = getByTestId(mockCardTestId);
    const flattenedStyle = StyleSheet.flatten(card.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should combine the root style and component style', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ cardProps: { style: { backgroundColor: 'red' } } }}>
        <Card variation="outlined" testID={mockCardTestId} style={{ borderWidth: 2 }} />
      </ThemeProvider>,
    );
    const card = getByTestId(mockCardTestId);
    const flattenedStyle = StyleSheet.flatten(card.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
    expect(flattenedStyle.borderWidth).toEqual(2);
  });
});

describe('CardHeader Component', () => {
  const mockCardHeaderTestId = 'card-header-test-id';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<CardHeader />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward ref correctly', () => {
    render(<CardHeader ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should apply the sx styles correctly', () => {
    const mockSx = { bg: 'red' };
    const { getByTestId } = render(<CardHeader sx={mockSx} testID={mockCardHeaderTestId} />);

    const cardHeader = getByTestId(mockCardHeaderTestId);
    const flattenedStyle = StyleSheet.flatten(cardHeader.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should apply the root style', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ cardHeaderProps: { style: { backgroundColor: 'red' } } }}>
        <CardHeader testID={mockCardHeaderTestId} />
      </ThemeProvider>,
    );
    const cardHeader = getByTestId(mockCardHeaderTestId);
    const flattenedStyle = StyleSheet.flatten(cardHeader.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should combine the root style and component style', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ cardHeaderProps: { style: { backgroundColor: 'red' } } }}>
        <CardHeader testID={mockCardHeaderTestId} style={{ borderWidth: 2 }} />
      </ThemeProvider>,
    );
    const cardHeader = getByTestId(mockCardHeaderTestId);
    const flattenedStyle = StyleSheet.flatten(cardHeader.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
    expect(flattenedStyle.borderWidth).toEqual(2);
  });
});

describe('CardContent Component', () => {
  const mockCardContentTestId = 'card-content-test-td';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<CardContent />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward ref correctly', () => {
    render(<CardContent ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should apply the sx styles correctly', () => {
    const mockSx = { bg: 'red' };
    const { getByTestId } = render(<CardContent sx={mockSx} testID={mockCardContentTestId} />);

    const cardHeader = getByTestId(mockCardContentTestId);
    const flattenedStyle = StyleSheet.flatten(cardHeader.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });
});

describe('CardAction', () => {
  const mockOnPress = jest.fn();
  const cardActionMockTestId = 'card-action-test-id';

  beforeEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<CardAction />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the child component correctly', () => {
    const { toJSON, getByText } = render(
      <CardAction>
        <Text>Hello</Text>
      </CardAction>,
    );
    const element = getByText('Hello');
    expect(element).toBeDefined();
    expect(toJSON()).toMatchSnapshot();
  });

  it('should call the function when press in action component', () => {
    jest.useFakeTimers();
    const { getByTestId } = render(
      <CardAction onPress={mockOnPress} testID={cardActionMockTestId}>
        <Text>Hello</Text>
      </CardAction>,
    );

    const element = getByTestId(cardActionMockTestId);
    fireEvent.press(element, { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });
});

describe('CardMedia', () => {
  const cardMediaMockTestId = 'card-media-test-id';

  it('should render correctly with default props', () => {
    const { toJSON } = render(<CardMedia />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the image', () => {
    const { getByTestId, toJSON } = render(
      <CardMedia testID={cardMediaMockTestId} source={{ uri: 'https://mock-image-url.com' }} />,
    );
    const element = getByTestId(cardMediaMockTestId);

    expect(element.props.source.uri).toEqual('https://mock-image-url.com');
    expect(toJSON()).toMatchSnapshot();
  });
});

describe('Card iOS design', () => {
  const testID = 'card-ios-test-id';
  const colors = getIOSColors(false);

  it('should render a rounded surface with a soft shadow and no elevation', () => {
    const { getByTestId } = render(<Card design="ios" testID={testID} />);
    const style = StyleSheet.flatten(getByTestId(testID).props.style);

    expect(style.backgroundColor).toEqual(colors.elevatedBackground);
    expect(style.borderRadius).toEqual(iosRadius.lg);
    expect(style.elevation).toEqual(0);
    expect(style.shadowOpacity).toBeGreaterThan(0);
  });

  it('should render the outlined variation with a hairline border and no shadow', () => {
    const { getByTestId } = render(<Card design="ios" variation="outlined" testID={testID} />);
    const style = StyleSheet.flatten(getByTestId(testID).props.style);

    expect(style.borderWidth).toEqual(StyleSheet.hairlineWidth);
    expect(style.borderColor).toEqual(colors.separator);
    expect(style.borderRadius).toEqual(iosRadius.lg);
    expect(style.shadowOpacity).toEqual(0);
  });

  it('should apply the sx and style props on top of the iOS defaults', () => {
    const { getByTestId } = render(<Card design="ios" sx={{ bg: 'red', r: 4 }} style={{ borderRadius: 2 }} testID={testID} />);
    const style = StyleSheet.flatten(getByTestId(testID).props.style);

    expect(style.backgroundColor).toEqual('red');
    expect(style.borderRadius).toEqual(2);
  });

  it('should use the ThemeProvider design and let the component design take precedence', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider design="ios">
        <Card testID="provider-card" />
        <Card design="material" testID="material-card" />
      </ThemeProvider>,
    );

    expect(StyleSheet.flatten(getByTestId('provider-card').props.style).borderRadius).toEqual(iosRadius.lg);
    expect(StyleSheet.flatten(getByTestId('material-card').props.style).borderRadius).toBeUndefined();
  });

  it('should pad the header and content and remove the ripple of the action', () => {
    const { getByTestId } = render(
      <Card design="ios">
        <CardHeader design="ios" testID="header" />
        <CardContent design="ios" testID="content" />
        <CardAction design="ios" onPress={jest.fn()} testID="action">
          <Text>Action</Text>
        </CardAction>
      </Card>,
    );

    expect(StyleSheet.flatten(getByTestId('header').props.style).paddingHorizontal).toEqual(16);
    expect(StyleSheet.flatten(getByTestId('content').props.style).padding).toEqual(16);
    expect(StyleSheet.flatten(getByTestId('action').props.style).minHeight).toEqual(44);
  });
});

describe('Card accessibility', () => {
  it('should expose the card header as a header', () => {
    const { getByTestId } = render(<CardHeader testID="header" />);

    expect(getByTestId('header').props.accessibilityRole).toBe('header');
  });
});
