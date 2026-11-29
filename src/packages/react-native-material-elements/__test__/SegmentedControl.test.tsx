import { Animated, I18nManager, StyleSheet } from 'react-native';
import { SegmentedControl } from '../src';
import { SegmentedControlContainer } from '../src/components/SegmentedControl/SegmentedControlContainer';
import { SegmentedControlItem } from '../src/components/SegmentedControl/SegmentedControlItem';
import { act, fireEvent, render } from './test-utils';

const setRTL = (isRTL: boolean) => {
  Object.defineProperty(I18nManager, 'isRTL', { configurable: true, get: () => isRTL });
};

describe('SegmentedControl accessibility', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  afterEach(() => {
    setRTL(false);
    jest.restoreAllMocks();
  });

  it('should expose the tablist and tab roles with the selected state', () => {
    const { getByRole, getAllByRole, UNSAFE_getByProps } = render(<SegmentedControl data={['One', 'Two']} selectedIndex={1} />);

    expect(UNSAFE_getByProps({ accessibilityRole: 'tablist' })).toBeTruthy();
    const [first, second] = getAllByRole('tab');
    expect(first.props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
    expect(second.props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(getByRole('tab', { name: 'Two' })).toBeTruthy();
  });

  it.each([
    [false, 100],
    [true, -100],
  ])('should move the thumb in the reading direction (isRTL: %s)', (isRTL, toValue) => {
    setRTL(isRTL);
    const spring = jest.spyOn(Animated, 'spring');
    const { getByTestId } = render(<SegmentedControl data={['One', 'Two']} selectedIndex={1} />);

    fireEvent(getByTestId('segmented-item-0'), 'layout', { nativeEvent: { layout: { width: 100, height: 30, x: 0, y: 0 } } });

    expect(spring).toHaveBeenLastCalledWith(expect.anything(), expect.objectContaining({ toValue, useNativeDriver: true }));
  });
});

describe('SegmentedControl component', () => {
  const mockSegmentedControllerTestId = 'mock-segmented-item-test-id';

  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<SegmentedControl data={['']} selectedIndex={0} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should call the onChange function', () => {
    const { getByTestId } = render(
      <SegmentedControl
        data={['First', 'Second']}
        selectedIndex={0}
        segmentedControlItemTestId={mockSegmentedControllerTestId}
        onChange={mockOnPress}
      />,
    );

    const firstItem = getByTestId(`${mockSegmentedControllerTestId}-0`);

    fireEvent(firstItem, 'press', { nativeEvent: {} });

    expect(firstItem).toBeDefined();
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should apply the correct segmentTextStyle', () => {
    const { getByText } = render(
      <SegmentedControl data={['First', 'Second']} selectedIndex={0} segmentTextStyle={{ color: 'red' }} />,
    );

    const firstItem = getByText('First');
    expect(firstItem).toBeDefined();

    expect(firstItem.props.style.color).toEqual('red');

    const secondItem = getByText('Second');
    expect(secondItem).toBeDefined();

    expect(secondItem.props.style.color).toEqual('red');
  });

  it('should apply the correct segmentTextStyle to specific item', () => {
    const { getByText } = render(
      <SegmentedControl
        data={['First', 'Second']}
        selectedIndex={0}
        segmentTextStyle={{ color: 'red' }}
        applySegmentItemTextStyleIndex={0}
      />,
    );

    const firstItem = getByText('First');
    expect(firstItem).toBeDefined();

    expect(firstItem.props.style.color).toEqual('red');
  });

  it('should apply the segmentItemStyles', () => {
    const { getByTestId } = render(
      <SegmentedControl
        data={['First', 'Second']}
        selectedIndex={0}
        segmentItemStyles={{ backgroundColor: 'red' }}
        segmentedControlItemTestId={mockSegmentedControllerTestId}
      />,
    );

    const segmentedFirstItem = getByTestId(`${mockSegmentedControllerTestId}-0`);
    const firstItemStyles = StyleSheet.flatten(segmentedFirstItem.props.style);
    expect(firstItemStyles).toEqual(expect.objectContaining({ backgroundColor: 'red' }));

    const segmentedSecondItem = getByTestId(`${mockSegmentedControllerTestId}-0`);
    const secondItemStyles = StyleSheet.flatten(segmentedSecondItem.props.style);
    expect(secondItemStyles).toEqual(expect.objectContaining({ backgroundColor: 'red' }));
  });

  it('should apply the segmentItemStyles', () => {
    const { getByTestId } = render(
      <SegmentedControl
        data={['First', 'Second']}
        selectedIndex={0}
        segmentItemStyles={{ backgroundColor: 'red', borderWidth: 1 }}
        segmentedControlItemTestId={mockSegmentedControllerTestId}
        applySegmentItemStyleIndex={0}
      />,
    );

    const segmentedFirstItem = getByTestId(`${mockSegmentedControllerTestId}-0`);
    const firstItemStyles = StyleSheet.flatten(segmentedFirstItem.props.style);
    expect(firstItemStyles).toEqual(expect.objectContaining({ backgroundColor: 'red', borderWidth: 1 }));
  });
});

describe('SegmentedControlContainer component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<SegmentedControlContainer />);
    expect(toJSON()).toMatchSnapshot();
  });
});

describe('SegmentedControlItem component', () => {
  const mockTestId = 'segmented-item-test-id';

  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<SegmentedControlItem data={''} index={0} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the data when data passed as string', () => {
    const { getByText } = render(<SegmentedControlItem data={'First'} index={0} />);

    const text = getByText('First');
    expect(text).toBeDefined();
  });

  it('should render the data when data passed as number', () => {
    const { getByText } = render(<SegmentedControlItem data={1000} index={0} />);

    const text = getByText('1000');
    expect(text).toBeDefined();
  });

  it('should called the onPress function when click on the SegmentedControlItem', () => {
    const { getByTestId } = render(<SegmentedControlItem data={''} testID={mockTestId} index={0} onPress={mockOnPress} />);

    const item = getByTestId(mockTestId);

    fireEvent(item, 'press', { nativeEvent: {} });

    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should called the onPress function with string data when click on the SegmentedControlItem', () => {
    const { getByTestId } = render(<SegmentedControlItem data={'data'} testID={mockTestId} index={0} onPress={mockOnPress} />);

    const item = getByTestId(mockTestId);

    fireEvent(item, 'press', { nativeEvent: {} });

    expect(mockOnPress).toHaveBeenCalledTimes(1);
    expect(mockOnPress).toHaveBeenCalledWith('data', 0);
  });

  it('should called the onPress function with object data when click on the SegmentedControlItem', () => {
    const { getByTestId } = render(
      <SegmentedControlItem data={{ title: 'label' }} testID={mockTestId} index={0} onPress={mockOnPress} />,
    );

    const item = getByTestId(mockTestId);

    fireEvent(item, 'press', { nativeEvent: {} });

    expect(mockOnPress).toHaveBeenCalledTimes(1);
    expect(mockOnPress).toHaveBeenCalledWith({ title: 'label' }, 0);
  });

  it('should render the iOS segmented control with a gray fill and a white thumb', () => {
    const { getByTestId, getByText, UNSAFE_getAllByType } = render(
      <SegmentedControl design="ios" data={['First', 'Second']} selectedIndex={1} testID="ios-segmented" />,
    );

    expect(StyleSheet.flatten(getByTestId('ios-segmented').props.style)).toEqual(
      expect.objectContaining({ height: 32, borderRadius: 9, backgroundColor: 'rgba(118,118,128,0.12)' }),
    );
    expect(StyleSheet.flatten(getByText('Second').props.style)).toEqual(
      expect.objectContaining({ fontWeight: '600', fontSize: 13 }),
    );
    expect(StyleSheet.flatten(getByText('First').props.style).fontWeight).toBe('500');
    const thumb = UNSAFE_getAllByType(Animated.View)[0];
    expect(StyleSheet.flatten(thumb.props.style)).toEqual(
      expect.objectContaining({ backgroundColor: '#FFFFFF', borderRadius: 7, elevation: 0 }),
    );
  });

  it('should use the ThemeProvider design', () => {
    const { getByTestId } = render(<SegmentedControlContainer testID="themed-container" />, { themeProps: { design: 'ios' } });

    expect(StyleSheet.flatten(getByTestId('themed-container').props.style).borderRadius).toBe(9);
  });
});
