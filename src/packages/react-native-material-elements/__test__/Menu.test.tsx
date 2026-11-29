import React, { createRef } from 'react';
import { act, fireEvent, render } from './test-utils';
import { I18nManager, View, StyleSheet } from 'react-native';
import { Menu, Text } from '../src';

describe('Menu component', () => {
  const menuMockTestId = 'menu-mock-test-id';
  const menuPortalTestId = 'menu-portal-test-id';

  const mockMenuRef = createRef<View>();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { toJSON } = render(<Menu />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render child components correctly', () => {
    const { toJSON, getByText } = render(
      <Menu>
        <Text>Child</Text>
      </Menu>,
    );
    const text = getByText('Child');
    expect(toJSON()).toMatchSnapshot();
    expect(text).toBeDefined();
  });

  it('should change the style of the menu component', () => {
    const { getByTestId } = render(<Menu testID={menuMockTestId} style={{ backgroundColor: 'red' }} />);
    const menu = getByTestId(menuMockTestId);
    expect(menu.props.style).toEqual(expect.objectContaining({ backgroundColor: 'red' }));
  });

  it('should attach ref correctly', () => {
    render(<Menu ref={mockMenuRef} />);
    expect(mockMenuRef.current).toBeDefined();
    expect(mockMenuRef.current).toBeInstanceOf(View);
  });

  it('should change the animation style', () => {
    const { getByTestId } = render(<Menu portalTestId={menuPortalTestId} portalProps={{ animationType: 'slide' }} />);
    const portal = getByTestId(menuPortalTestId);
    expect(portal.props.animationType).toEqual('slide');
  });

  it('menu component will take full width if passed fullWidth prop', () => {
    const { getByTestId } = render(<Menu testID={menuMockTestId} fullWidth />);
    const menu = getByTestId(menuMockTestId);
    expect(menu.props.style).toEqual(expect.objectContaining({ width: '100%' }));
  });

  it('menu component will change the width and hight if passed width and height props', () => {
    const { getByTestId } = render(<Menu testID={menuMockTestId} width={200} height={300} />);
    const menu = getByTestId(menuMockTestId);
    expect(menu.props.style).toEqual(expect.objectContaining({ width: 200, height: 300 }));
  });

  it('should render the iOS design with rounded corners, iOS colors and no elevation', () => {
    const { getByTestId } = render(<Menu design="ios" testID={menuMockTestId} />);
    const style = StyleSheet.flatten(getByTestId(menuMockTestId).props.style);

    expect(style).toEqual(expect.objectContaining({ borderRadius: 14, backgroundColor: '#FFFFFF', elevation: 0 }));
  });

  it('should use the ThemeProvider design and keep the custom background color', () => {
    const { getByTestId } = render(<Menu backgroundColor="red" testID={menuMockTestId} />, { themeProps: { design: 'ios' } });
    const style = StyleSheet.flatten(getByTestId(menuMockTestId).props.style);

    expect(style).toEqual(expect.objectContaining({ borderRadius: 14, backgroundColor: 'red' }));
  });
});

describe('Menu accessibility and RTL', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  // isRTL is a plain value in the RN mock, expose it as a getter so it can be spied on
  beforeAll(() => {
    Object.defineProperty(I18nManager, 'isRTL', { get: () => false, configurable: true });
  });

  const anchorEl = { x: 20, y: 0, width: 40, height: 20, pageX: 20, pageY: 0 };

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should expose the popup as a modal menu', () => {
    const { getByTestId } = render(
      <Menu open testID="menu">
        <Text>Item</Text>
      </Menu>,
    );

    const menu = getByTestId('menu');
    expect(menu.props.accessibilityRole).toBe('menu');
    expect(menu.props.accessibilityViewIsModal).toBe(true);
    expect(menu.props.importantForAccessibility).toBe('yes');
  });

  it('should let the consumer override the accessibility role', () => {
    const { getByTestId } = render(
      <Menu open testID="menu" accessibilityRole="list">
        <Text>Item</Text>
      </Menu>,
    );

    expect(getByTestId('menu').props.accessibilityRole).toBe('list');
  });

  it('should make the horizontal position relative to the right edge in RTL', () => {
    const layout = { nativeEvent: { layout: { x: 0, y: 0, width: 100, height: 50 } } };
    const getTranslateX = () => {
      const { getByTestId } = render(
        <Menu open testID="menu" anchorEl={anchorEl}>
          <Text>Item</Text>
        </Menu>,
      );
      fireEvent(getByTestId('menu'), 'layout', layout);
      return StyleSheet.flatten(getByTestId('menu').props.style).transform[0].translateX;
    };

    const ltr = getTranslateX();
    jest.spyOn(I18nManager, 'isRTL', 'get').mockReturnValue(true);
    expect(getTranslateX()).toBeLessThan(ltr);
  });
});
