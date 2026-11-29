import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from './test-utils';
import { AppBar, AppBarItem } from '../src';

describe('AppBar', () => {
  it('should render correctly without any props', () => {
    const { toJSON } = render(<AppBar />);
    expect(toJSON()).toMatchSnapshot();
  });
});

describe('AppBarItem', () => {
  it('should render correctly without any props', () => {
    const { toJSON } = render(<AppBarItem />);
    expect(toJSON()).toMatchSnapshot();
  });
});

describe('AppBar ios design', () => {
  const flat = (style: unknown) => StyleSheet.flatten(style as any);

  it('should render a flat translucent bar with a hairline border and a centered headline title', () => {
    const { getByTestId, getByText } = render(
      <AppBar design="ios" testID="bar" title="Inbox">
        <AppBarItem testID="item" />
      </AppBar>,
    );

    expect(flat(getByTestId('bar').props.style)).toEqual(
      expect.objectContaining({
        minHeight: 44,
        elevation: 0,
        borderBottomWidth: StyleSheet.hairlineWidth,
        backgroundColor: expect.stringMatching(/^#(FFFFFF|1C1C1E)F2$/),
      }),
    );
    expect(flat(getByText('Inbox').props.style)).toEqual(
      expect.objectContaining({ fontSize: 17, fontWeight: '600', textAlign: 'center' }),
    );
    expect(flat(getByTestId('item').props.style)).toEqual(expect.objectContaining({ minWidth: 44, minHeight: 44 }));
  });

  it('should follow the ThemeProvider design and keep the user styles on top', () => {
    const { getByTestId } = render(<AppBar testID="bar" style={{ minHeight: 56 }} />, { themeProps: { design: 'ios' } });

    expect(flat(getByTestId('bar').props.style)).toEqual(
      expect.objectContaining({ minHeight: 56, borderBottomWidth: StyleSheet.hairlineWidth }),
    );
  });

  it('should let the component design win over the ThemeProvider design', () => {
    const { getByTestId } = render(<AppBar testID="bar" design="material" />, { themeProps: { design: 'ios' } });

    expect(flat(getByTestId('bar').props.style).borderBottomWidth).toBeUndefined();
  });
});

describe('AppBar accessibility', () => {
  it('should expose the string title as a header', () => {
    const { getByText } = render(<AppBar title="Inbox" />);

    expect(getByText('Inbox').props.accessibilityRole).toBe('header');
  });
});
