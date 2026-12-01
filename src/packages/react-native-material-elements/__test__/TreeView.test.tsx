import React from 'react';
import { AccessibilityInfo, Animated, I18nManager, StyleSheet, Text as RnText, View } from 'react-native';
import { TreeView, TreeViewNode, gray, primary } from '../src';
import { act, fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const nodes: TreeViewNode[] = [
  {
    id: 'docs',
    label: 'Documents',
    icon: <RnText>D</RnText>,
    children: [
      { id: 'cv', label: 'CV', icon: ({ expanded, selected }) => <RnText>{`cv-${expanded}-${selected}`}</RnText> },
      { id: 'photos', label: 'Photos', children: [{ id: 'beach', label: 'Beach' }] },
      { id: 'secret', label: 'Secret', disabled: true },
    ],
  },
  { id: 'music', label: 'Music', children: [{ id: 'song', label: 'Song' }], disabled: true },
  { id: 'readme', label: 'README' },
];

describe('TreeView Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render the root nodes with the tree and treeitem roles', () => {
    const { getByTestId, getByText, queryByText } = render(<TreeView nodes={nodes} />);

    expect(getByTestId('tree-view').props.role).toBe('tree');
    expect(getByText('Documents')).toBeTruthy();
    expect(getByText('README')).toBeTruthy();
    expect(queryByText('CV')).toBeNull();
    expect(getByTestId('tree-view-item-docs').props.role).toBe('treeitem');
    expect(getByTestId('tree-view-item-docs').props.accessibilityLabel).toBe('Documents');
  });

  it('should expand and collapse a node by pressing it when the selection is off', () => {
    const { getByTestId, queryByText } = render(<TreeView nodes={nodes} />);

    expect(getByTestId('tree-view-item-docs').props.accessibilityState).toEqual({ disabled: false, expanded: false });
    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(queryByText('CV')).toBeTruthy();
    expect(queryByText('Photos')).toBeTruthy();
    expect(getByTestId('tree-view-item-docs').props.accessibilityState.expanded).toBe(true);
    expect(getByTestId('tree-view-group-docs').props.role).toBe('group');

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(queryByText('CV')).toBeNull();
  });

  it('should start with the defaultExpandedIds expanded and report toggles', () => {
    const onToggle = jest.fn();
    const { getByTestId, getByText, queryByText } = render(
      <TreeView nodes={nodes} defaultExpandedIds={['docs']} onToggle={onToggle} />,
    );

    expect(getByText('Photos')).toBeTruthy();
    fireEvent.press(getByTestId('tree-view-item-photos'));
    expect(onToggle).toHaveBeenLastCalledWith(nodes[0].children?.[1], true, ['docs', 'photos']);
    expect(getByText('Beach')).toBeTruthy();

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(onToggle).toHaveBeenLastCalledWith(nodes[0], false, ['photos']);
    expect(queryByText('CV')).toBeNull();
  });

  it('should not change the expanded nodes by itself when expandedIds is controlled', () => {
    const onToggle = jest.fn();
    const { getByTestId, queryByText, rerender } = render(<TreeView nodes={nodes} expandedIds={[]} onToggle={onToggle} />);

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(onToggle).toHaveBeenCalledWith(nodes[0], true, ['docs']);
    expect(queryByText('CV')).toBeNull();

    rerender(<TreeView nodes={nodes} expandedIds={['docs']} onToggle={onToggle} />);
    expect(queryByText('CV')).toBeTruthy();
  });

  it('should do nothing when a leaf is pressed and the selection is off', () => {
    const onToggle = jest.fn();
    const { getByTestId } = render(<TreeView nodes={nodes} onToggle={onToggle} />);

    fireEvent.press(getByTestId('tree-view-item-readme'));
    expect(onToggle).not.toHaveBeenCalled();
    expect(getByTestId('tree-view-item-readme').props.accessibilityState).toEqual({ disabled: false });
    expect(getByTestId('tree-view-item-readme').props.accessibilityState.expanded).toBeUndefined();
  });

  it('should not toggle or select disabled nodes', () => {
    const onToggle = jest.fn();
    const onSelectionChange = jest.fn();
    const { getByTestId, rerender } = render(<TreeView nodes={nodes} onToggle={onToggle} />);

    fireEvent.press(getByTestId('tree-view-item-music'));
    expect(onToggle).not.toHaveBeenCalled();
    expect(getByTestId('tree-view-item-music').props.accessibilityState.disabled).toBe(true);

    rerender(
      <TreeView
        nodes={nodes}
        selectionMode="multiple"
        expandedIds={['docs']}
        onSelectionChange={onSelectionChange}
        onToggle={onToggle}
      />,
    );
    fireEvent.press(getByTestId('tree-view-item-secret'));
    fireEvent.press(getByTestId('tree-view-toggle-music'));
    expect(onSelectionChange).not.toHaveBeenCalled();
    expect(onToggle).not.toHaveBeenCalled();
  });

  it('should select a single node and keep it selected when pressed again', () => {
    const onSelectionChange = jest.fn();
    const { getByTestId } = render(<TreeView nodes={nodes} selectionMode="single" onSelectionChange={onSelectionChange} />);

    fireEvent.press(getByTestId('tree-view-item-readme'));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['readme'], nodes[2]);
    expect(getByTestId('tree-view-item-readme').props.accessibilityState.selected).toBe(true);

    fireEvent.press(getByTestId('tree-view-item-readme'));
    expect(onSelectionChange).toHaveBeenCalledTimes(1);

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['docs'], nodes[0]);
    expect(getByTestId('tree-view-item-readme').props.accessibilityState.selected).toBe(false);
  });

  it('should select and deselect several nodes in multiple mode', () => {
    const onSelectionChange = jest.fn();
    const { getByTestId } = render(
      <TreeView nodes={nodes} selectionMode="multiple" defaultSelectedIds={['readme']} onSelectionChange={onSelectionChange} />,
    );

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['readme', 'docs'], nodes[0]);
    fireEvent.press(getByTestId('tree-view-item-readme'));
    expect(onSelectionChange).toHaveBeenLastCalledWith(['docs'], nodes[2]);
  });

  it('should support controlled selectedIds', () => {
    const { getByTestId, rerender } = render(<TreeView nodes={nodes} selectionMode="single" selectedIds={[]} />);

    fireEvent.press(getByTestId('tree-view-item-readme'));
    expect(getByTestId('tree-view-item-readme').props.accessibilityState.selected).toBe(false);

    rerender(<TreeView nodes={nodes} selectionMode="single" selectedIds={['readme']} />);
    expect(getByTestId('tree-view-item-readme').props.accessibilityState.selected).toBe(true);
  });

  it('should toggle with the chevron button and select with the row when the selection is on', () => {
    const onToggle = jest.fn();
    const onSelectionChange = jest.fn();
    const { getByTestId, queryByText, getByLabelText } = render(
      <TreeView nodes={nodes} selectionMode="single" onToggle={onToggle} onSelectionChange={onSelectionChange} />,
    );

    expect(getByTestId('tree-view-toggle-docs').props.accessibilityRole).toBe('button');
    expect(getByLabelText('Expand Documents')).toBeTruthy();
    fireEvent.press(getByTestId('tree-view-toggle-docs'));
    expect(onToggle).toHaveBeenCalledWith(nodes[0], true, ['docs']);
    expect(queryByText('CV')).toBeTruthy();
    expect(getByLabelText('Collapse Documents').props.accessibilityState.expanded).toBe(true);
    expect(onSelectionChange).not.toHaveBeenCalled();

    fireEvent.press(getByTestId('tree-view-item-docs'));
    expect(onSelectionChange).toHaveBeenCalledWith(['docs'], nodes[0]);
    expect(queryByText('CV')).toBeTruthy();
  });

  it('should render static and function icons', () => {
    const { getByText, getByTestId } = render(<TreeView nodes={nodes} selectionMode="single" defaultExpandedIds={['docs']} />);

    expect(getByText('D')).toBeTruthy();
    expect(getByText('cv-false-false')).toBeTruthy();
    fireEvent.press(getByTestId('tree-view-item-cv'));
    expect(getByText('cv-false-true')).toBeTruthy();
  });

  it('should indent the nested rows with the start padding', () => {
    const { getByTestId } = render(<TreeView nodes={nodes} defaultExpandedIds={['docs', 'photos']} indentation={10} />);

    expect(flat(getByTestId('tree-view-row-docs')).paddingStart).toBe(4);
    expect(flat(getByTestId('tree-view-row-photos')).paddingStart).toBe(14);
    expect(flat(getByTestId('tree-view-row-beach')).paddingStart).toBe(24);
    expect(flat(getByTestId('tree-view-row-beach')).paddingLeft).toBeUndefined();
  });

  it('should use the default indentation', () => {
    const { getByTestId } = render(<TreeView nodes={nodes} defaultExpandedIds={['docs']} />);

    expect(flat(getByTestId('tree-view-row-cv')).paddingStart).toBe(24);
  });

  it('should use the theme colors in material design and the system colors in iOS design', () => {
    const { getByTestId, rerender } = render(<TreeView nodes={nodes} selectionMode="single" defaultSelectedIds={['readme']} />);
    expect(flat(getByTestId('tree-view-label-docs')).color).toBe(gray[900]);
    expect(flat(getByTestId('tree-view-label-readme')).color).toBe(primary[800]);
    expect(flat(getByTestId('tree-view-row-readme')).backgroundColor).toBe(primary[100]);

    rerender(<TreeView nodes={nodes} design="ios" selectionMode="single" defaultSelectedIds={['readme']} />);
    expect(flat(getByTestId('tree-view-label-docs')).color).toBe('#000000');
    expect(flat(getByTestId('tree-view-label-readme')).color).toBe('#007AFF');
    expect(flat(getByTestId('tree-view-row-readme')).backgroundColor).toBe('rgba(118,118,128,0.12)');
  });

  it('should fade the disabled rows and the pressed iOS rows', () => {
    const { getByTestId, rerender } = render(<TreeView nodes={nodes} />);
    expect(flat(getByTestId('tree-view-row-music')).opacity).toBe(0.38);
    expect(flat(getByTestId('tree-view-row-docs')).opacity).toBe(1);

    rerender(<TreeView nodes={nodes} design="ios" />);
    expect(flat(getByTestId('tree-view-row-music')).opacity).toBe(0.4);
  });

  it('should follow the ThemeProvider design and render in dark mode for every theme version', () => {
    const provider = render(<TreeView nodes={nodes} selectionMode="single" />, { themeProps: { design: 'ios' } });
    expect(flat(provider.getByTestId('tree-view-label-docs')).color).toBe('#000000');
    provider.unmount();

    (['v1', 'v2', 'v3', 'v4', 'v5'] as const).forEach(themeVersion => {
      (['material', 'ios'] as const).forEach(design => {
        const view = render(<TreeView nodes={nodes} design={design} selectionMode="single" defaultSelectedIds={['readme']} />, {
          themeProps: { themeVersion, mode: 'dark' },
        });
        expect(view.getByText('README')).toBeTruthy();
        view.unmount();
      });
    });
  });

  it('should forward the ref, the testID and view props', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(<TreeView ref={ref} testID="files" nodes={nodes} accessibilityLabel="Files" />);

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('files').props.accessibilityLabel).toBe('Files');
    expect(getByTestId('files-item-docs')).toBeTruthy();
  });

  it('should apply the style, sx, item style and label style props', () => {
    const { getByTestId } = render(
      <TreeView
        nodes={nodes}
        style={{ backgroundColor: 'red' }}
        sx={{ p: 4 }}
        itemStyle={{ minHeight: 60 }}
        labelStyle={{ fontSize: 30 }}
      />,
    );

    expect(flat(getByTestId('tree-view')).backgroundColor).toBe('red');
    expect(flat(getByTestId('tree-view-row-docs')).minHeight).toBe(60);
    expect(flat(getByTestId('tree-view-label-docs')).fontSize).toBe(30);
  });

  it('should mirror the collapsed chevron in right-to-left layouts', () => {
    const rotation = (element: { props: { style?: unknown } }) =>
      (flat(element).transform as { rotate: { interpolate?: unknown } }[])[0].rotate;
    const original = I18nManager.isRTL;

    Object.defineProperty(I18nManager, 'isRTL', { value: false, configurable: true });
    const ltr = render(<TreeView nodes={nodes} />);
    expect(JSON.stringify(rotation(ltr.getByTestId('tree-view-chevron-docs', { includeHiddenElements: true })))).toContain(
      '-90deg',
    );
    ltr.unmount();

    Object.defineProperty(I18nManager, 'isRTL', { value: true, configurable: true });
    const rtl = render(<TreeView nodes={nodes} />);
    expect(JSON.stringify(rotation(rtl.getByTestId('tree-view-chevron-docs', { includeHiddenElements: true })))).toContain(
      '"90deg"',
    );
    Object.defineProperty(I18nManager, 'isRTL', { value: original, configurable: true });
  });

  it('should animate the chevron natively and skip the animation when reduced motion is on', async () => {
    const timing = jest.spyOn(Animated, 'timing');
    const first = render(<TreeView nodes={nodes} />);

    fireEvent.press(first.getByTestId('tree-view-item-docs'));
    expect(timing).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ useNativeDriver: true, duration: 200, toValue: 1 }),
    );

    first.unmount();
    (AccessibilityInfo.isReduceMotionEnabled as jest.Mock).mockResolvedValue(true);
    const reduced = render(<TreeView nodes={nodes} />);
    await act(async () => {
      await Promise.resolve();
    });
    timing.mockClear();
    await act(async () => {
      fireEvent.press(reduced.getByTestId('tree-view-item-docs'));
    });
    expect(timing).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ duration: 0 }));
  });
});
