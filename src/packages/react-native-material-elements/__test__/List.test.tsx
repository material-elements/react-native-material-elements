import React from 'react';
import { fireEvent, render, waitFor } from './test-utils';
import { getIOSColors, gray, iosRadius, List, ListItem, ListItemText, Text, ThemeProvider } from '../src';
import { StyleSheet, View } from 'react-native';
import { BaseStyles } from '../src/libraries/style/styleTypes';
import { BOTTOM_LARGE_SPACING, BOTTOM_MEDIUM_SPACING, BOTTOM_SMALL_SPACING } from '../src/components/List/constants';

describe('List Component', () => {
  const mockListTestId = 'list-test-id';
  const mockSubHeaderContainerTestId = 'sub-header-container-test-id';
  const mockSubHeaderTestId = 'sub-header-test-id';
  const mockSubHeader = 'mock-sub-header';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<List />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should render the child component', async () => {
    const { toJSON } = render(
      <List>
        <Text>Mock</Text>
      </List>,
    );
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward the ref correctly', () => {
    render(<List ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should apply the sx styles', () => {
    const mockSx: BaseStyles = { bg: 'red', r: 10 };
    const { getByTestId } = render(<List sx={mockSx} testID={mockListTestId} />);

    const list = getByTestId(mockListTestId);
    const flattenedStyle = StyleSheet.flatten(list.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
    expect(flattenedStyle.borderRadius).toEqual(10);
  });

  it('should render the sub header if passed the subHeader prop', () => {
    const { getByText } = render(<List subheader={mockSubHeader} />);

    const subHeader = getByText(mockSubHeader);
    expect(subHeader).toBeDefined();
  });

  it('should customize the sub header container styles when passed the subheaderContainerStyles prop', () => {
    const { getByTestId } = render(
      <List
        subheader={mockSubHeader}
        subheaderContainerStyles={{ backgroundColor: 'red' }}
        subHeaderContainerTestId={mockSubHeaderContainerTestId}
      />,
    );

    const subHeaderContainer = getByTestId(mockSubHeaderContainerTestId);
    const flattenedStyle = StyleSheet.flatten(subHeaderContainer.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should customize the sub header when passed the subheaderProps', () => {
    const { getByTestId } = render(
      <List subheaderProps={{ testID: mockSubHeaderTestId, style: { color: 'red' } }} subheader={mockSubHeader} />,
    );

    const subHeader = getByTestId(mockSubHeaderTestId);
    const flattenedStyle = StyleSheet.flatten(subHeader.props.style);
    expect(flattenedStyle.color).toEqual('red');
  });
});

describe('ListItem Component', () => {
  const mockListItemTestId = 'list-item-test-id';
  const mockListItemContainerTestId = 'list-item-container-test-id';

  const mockRef = React.createRef<View>();
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<ListItem />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward the ref correctly', () => {
    render(<ListItem ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should render the child component', async () => {
    const { toJSON } = render(
      <ListItem>
        <Text>Mock</Text>
      </ListItem>,
    );
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should apply the list item container styles', () => {
    const { getByTestId } = render(
      <ListItem listItemContainerTestId={mockListItemContainerTestId} listContainerStyles={{ backgroundColor: 'red' }} />,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should render the end adornment correctly', () => {
    const { getByText } = render(<ListItem endAdornment={<Text>adornment</Text>} />);

    const adornment = getByText('adornment');
    expect(adornment).toBeDefined();
  });

  it('should render the start adornment correctly', () => {
    const { getByText } = render(<ListItem startAdornment={<Text>adornment</Text>} />);

    const adornment = getByText('adornment');
    expect(adornment).toBeDefined();
  });

  it('should apply the active color on the selected item when passed the selected prop', () => {
    const { getByTestId } = render(<ListItem listItemContainerTestId={mockListItemContainerTestId} selected />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.backgroundColor).toEqual(gray[100]);
  });

  it('should apply the active custom color on the selected item when passed the selected and selectedColor props', () => {
    const { getByTestId } = render(
      <ListItem selectedColor={'red'} listItemContainerTestId={mockListItemContainerTestId} selected />,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should disable the bottom spacing when passed the disableBottomSpacing prop', () => {
    const { getByTestId } = render(<ListItem disableBottomSpacing listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.marginBottom).toEqual('auto');
  });

  it('should apply the bottom spacing when bottomSpacingType is (small)', () => {
    const { getByTestId } = render(<ListItem bottomSpacingType="small" listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.marginBottom).toEqual(BOTTOM_SMALL_SPACING);
  });

  it('should apply the bottom spacing when bottomSpacingType is (medium)', () => {
    const { getByTestId } = render(<ListItem bottomSpacingType="medium" listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.marginBottom).toEqual(BOTTOM_MEDIUM_SPACING);
  });

  it('should apply the bottom spacing when bottomSpacingType is (large)', () => {
    const { getByTestId } = render(<ListItem bottomSpacingType="large" listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.marginBottom).toEqual(BOTTOM_LARGE_SPACING);
  });

  it('should apply the outline when showOutline prop is passed', () => {
    const { getByTestId } = render(<ListItem showOutline listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.borderColor).toEqual(gray[400]);
  });

  it('should apply the outline width when outlineWidth prop is passed', () => {
    const { getByTestId } = render(
      <ListItem showOutline outlineWidth={2} listItemContainerTestId={mockListItemContainerTestId} />,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.borderColor).toEqual(gray[400]);
    expect(flattenedStyle.borderWidth).toEqual(2);
  });

  it('should apply the outline color when outlineColor prop is passed', () => {
    const { getByTestId } = render(
      <ListItem showOutline outlineWidth={2} outlineColor={'red'} listItemContainerTestId={mockListItemContainerTestId} />,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.borderWidth).toEqual(2);
    expect(flattenedStyle.borderColor).toEqual('red');
  });

  it('should apply the gray color when showDefaultBg prop is passed', () => {
    const { getByTestId } = render(<ListItem showDefaultBg listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.backgroundColor).toEqual(gray[50]);
  });

  it('should apply the soft border radius when softRadius prop passed', () => {
    const { getByTestId } = render(<ListItem softRadius listItemContainerTestId={mockListItemContainerTestId} />);

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenedStyle = StyleSheet.flatten(listItem.props.style);
    expect(flattenedStyle.borderRadius).toEqual(10);
  });

  it('should called the onPress function when clicked on the list item', () => {
    jest.useFakeTimers();
    const { getByTestId } = render(<ListItem onPress={mockOnPress} testID={mockListItemTestId} />);

    const listItem = getByTestId(mockListItemTestId);
    fireEvent.press(listItem, { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it("should't called the onPress function when list item is disabled", () => {
    const { getByTestId } = render(<ListItem disabled onPress={mockOnPress} testID={mockListItemTestId} />);

    const listItem = getByTestId(mockListItemTestId);
    fireEvent.press(listItem, { nativeEvent: {} });
    expect(mockOnPress).not.toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(0);
  });

  it('should override ( overrideRootBottomSpacing ) root config', () => {
    const { getByTestId } = render(
      <ThemeProvider
        components={{
          listItemProps: {
            disableBottomSpacing: false,
          },
        }}>
        <ListItem overrideRootBottomSpacing disableBottomSpacing listItemContainerTestId={mockListItemContainerTestId} />
      </ThemeProvider>,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    const flattenStyles = StyleSheet.flatten(listItem.props.style);
    expect(flattenStyles).toEqual(expect.objectContaining({ marginBottom: 'auto' }));
  });

  it('should render the actionType ( root ) component correctly', () => {
    const { toJSON } = render(<ListItem actionType="root" />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should not render child if action type is not valid', () => {
    const { getByTestId } = render(
      <ListItem
        overrideRootBottomSpacing
        actionType={'unknown' as any}
        disableBottomSpacing
        listItemContainerTestId={mockListItemContainerTestId}
      />,
    );

    const listItem = getByTestId(mockListItemContainerTestId);
    expect(listItem.children.length).toEqual(0);
  });
});

describe('ListItemText Component', () => {
  const mockListItemTextTestId = 'list-item-text-test-id';

  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<ListItemText />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward the ref correctly', () => {
    render(<ListItemText ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should render the primary text', () => {
    const { getByText } = render(<ListItemText primary="primary" />);

    const primary = getByText('primary');
    expect(primary).toBeDefined();
  });

  it('should render the secondary text', () => {
    const { getByText } = render(<ListItemText secondary="secondary" />);

    const secondary = getByText('secondary');
    expect(secondary).toBeDefined();
  });

  it('should apply the primary styles when passed primaryLabelStyles prop', () => {
    const { getByText } = render(<ListItemText primaryLabelStyles={{ color: 'red' }} primary="primary" />);

    const primary = getByText('primary');
    expect(primary.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should apply the primary styles when passed secondaryLabelStyles prop', () => {
    const { getByText } = render(<ListItemText secondaryLabelStyles={{ color: 'red' }} secondary="secondary" />);

    const secondary = getByText('secondary');
    expect(secondary.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should remove the padding when passed the disableLeftPadding prop', () => {
    const { getByTestId } = render(<ListItemText testID={mockListItemTextTestId} primary="primary" disableLeftPadding />);

    const listItemTextContainer = getByTestId(mockListItemTextTestId);
    expect(listItemTextContainer.props.style).not.toHaveProperty('paddingStart');
  });
});

describe('List iOS design', () => {
  const colors = getIOSColors(false);

  it('should render an inset grouped list with hairline separators between the rows', () => {
    const { toJSON } = render(
      <List design="ios" subheader="Settings">
        <ListItem listItemContainerTestId="row" />
        <ListItem listItemContainerTestId="row" />
        <ListItem listItemContainerTestId="row" />
      </List>,
    );

    const group = (toJSON() as any).children[1];
    const groupStyle = StyleSheet.flatten(group.props.style);
    expect(groupStyle.borderRadius).toEqual(iosRadius.md);
    expect(groupStyle.overflow).toEqual('hidden');
    expect(groupStyle.backgroundColor).toEqual(colors.elevatedBackground);

    const separators = group.children.filter(
      (child: any) => StyleSheet.flatten(child.props.style)?.height === StyleSheet.hairlineWidth,
    );
    expect(separators).toHaveLength(2);
    expect(StyleSheet.flatten(separators[0].props.style)).toMatchObject({ backgroundColor: colors.separator, marginStart: 16 });
  });

  it('should render a 44pt row without bottom spacing and highlight it when pressed', () => {
    const { getByTestId } = render(
      <ListItem design="ios" listItemContainerTestId="row" testID="button" onPress={jest.fn()}>
        <Text>Row</Text>
      </ListItem>,
    );

    expect(StyleSheet.flatten(getByTestId('row').props.style).marginBottom).toEqual(0);
    expect(StyleSheet.flatten(getByTestId('row').props.style).backgroundColor).toEqual('transparent');

    fireEvent(getByTestId('button'), 'pressIn');
    expect(StyleSheet.flatten(getByTestId('row').props.style).backgroundColor).toEqual(colors.gray4);
    fireEvent(getByTestId('button'), 'pressOut');
    expect(StyleSheet.flatten(getByTestId('row').props.style).backgroundColor).toEqual('transparent');
  });

  it('should use iOS typography for the list item text and the ThemeProvider design', () => {
    const { getByText } = render(<ListItemText primary="Primary" secondary="Secondary" />, { themeProps: { design: 'ios' } });

    expect(StyleSheet.flatten(getByText('Primary').props.style)).toMatchObject({ fontSize: 17, color: colors.label });
    expect(StyleSheet.flatten(getByText('Secondary').props.style)).toMatchObject({ fontSize: 15, color: colors.secondaryLabel });
  });

  it('should let the component design take precedence over the ThemeProvider design', () => {
    const { getByTestId } = render(<ListItem design="material" listItemContainerTestId="row" />, {
      themeProps: { design: 'ios' },
    });

    expect(StyleSheet.flatten(getByTestId('row').props.style).marginBottom).toEqual(BOTTOM_MEDIUM_SPACING);
  });
});

describe('List accessibility', () => {
  it('should expose the list and its subheader roles', () => {
    const { getByTestId, getByText } = render(<List testID="list" subheader="Section" />);

    expect(getByTestId('list').props.accessibilityRole).toBe('list');
    expect(getByText('Section').props.accessibilityRole).toBe('header');
  });

  it('should expose the selected state of the list item', () => {
    const { getByRole } = render(
      <ListItem selected>
        <ListItemText primary="Item" />
      </ListItem>,
    );

    expect(getByRole('button').props.accessibilityState).toMatchObject({ selected: true, disabled: false });
  });
});
