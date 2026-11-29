import React from 'react';
import { Pressable, StyleSheet, Text as RnText, View } from 'react-native';
import { EmptyState, gray } from '../src';
import { fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

describe('EmptyState Component', () => {
  it('should render the icon, title, description and actions', () => {
    const onPrimary = jest.fn();
    const onSecondary = jest.fn();
    const { getByText, getByLabelText, getByTestId } = render(
      <EmptyState
        icon={<RnText>icon</RnText>}
        title="No results"
        description="Try another search"
        action={<Pressable accessibilityLabel="Retry" onPress={onPrimary} />}
        secondaryAction={<Pressable accessibilityLabel="Clear" onPress={onSecondary} />}
      />,
    );

    expect(getByTestId('empty-state-icon')).toBeTruthy();
    expect(getByText('No results')).toBeTruthy();
    expect(getByText('Try another search')).toBeTruthy();

    fireEvent.press(getByLabelText('Retry'));
    fireEvent.press(getByLabelText('Clear'));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it('should only render the slots that are provided', () => {
    const { queryByTestId, getByText } = render(<EmptyState title="Nothing here" />);

    expect(getByText('Nothing here')).toBeTruthy();
    expect(queryByTestId('empty-state-icon')).toBeNull();
    expect(queryByTestId('empty-state-description')).toBeNull();
    expect(queryByTestId('empty-state-actions')).toBeNull();
  });

  it('should render the children between the description and the actions', () => {
    const { getByTestId } = render(<EmptyState title="Title" action={<RnText>go</RnText>} children={<RnText>extra</RnText>} />);

    expect(getByTestId('empty-state-content')).toBeTruthy();
  });

  it('should expose the title as a header', () => {
    const { getByTestId } = render(<EmptyState title="No results" />);

    expect(getByTestId('empty-state-title').props.accessibilityRole).toBe('header');
  });

  it('should forward the ref, the testID and view props', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(<EmptyState ref={ref} testID="empty" title="x" accessibilityLabel="Empty list" />);

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('empty').props.accessibilityLabel).toBe('Empty list');
    expect(getByTestId('empty-title')).toBeTruthy();
  });

  it('should accept nodes for the title and the description', () => {
    const { getByText } = render(
      <EmptyState title={<RnText>Custom title</RnText>} description={<RnText>Custom description</RnText>} />,
    );

    expect(getByText('Custom title')).toBeTruthy();
    expect(getByText('Custom description')).toBeTruthy();
  });

  it('should scale the spacing and text with the size', () => {
    const { getByTestId, getByText, rerender } = render(<EmptyState title="Title" />);
    const medium = flat(getByText('Title')).fontSize;
    expect(flat(getByTestId('empty-state')).padding).toBe(24);

    rerender(<EmptyState title="Title" size="large" />);
    expect(flat(getByText('Title')).fontSize).toBeGreaterThan(medium);
    expect(flat(getByTestId('empty-state')).padding).toBe(32);
  });

  it('should use the theme colors in material design and the system colors in iOS design', () => {
    const { getByText, rerender } = render(<EmptyState title="Title" description="Description" />);
    expect(flat(getByText('Title')).color).toBe(gray[900]);
    expect(flat(getByText('Description')).color).toBe(gray[600]);

    rerender(<EmptyState title="Title" description="Description" design="ios" />);
    expect(flat(getByText('Title')).color).toBe('#000000');
    expect(flat(getByText('Description')).color).toBe('rgba(60,60,67,0.6)');
  });

  it('should apply the style, sx and text style props', () => {
    const { getByTestId, getByText } = render(
      <EmptyState
        title="Title"
        description="Description"
        style={{ backgroundColor: 'red' }}
        titleStyle={{ fontSize: 40 }}
        descriptionStyle={{ fontSize: 30 }}
      />,
    );

    expect(flat(getByTestId('empty-state')).backgroundColor).toBe('red');
    expect(flat(getByText('Title')).fontSize).toBe(40);
    expect(flat(getByText('Description')).fontSize).toBe(30);
  });
});
