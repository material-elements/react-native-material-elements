import React from 'react';
import { AccessibilityInfo, Text, View } from 'react-native';
import { Collapse } from '../src';
import { act, configure, fireEvent, render } from './test-utils';

configure({ defaultIncludeHiddenElements: true });

const flat = (style: any) => (Array.isArray(style) ? Object.assign({}, ...style.flat(5).filter(Boolean)) : style) as any;
const layoutContent = (el: any, height: number) =>
  fireEvent(el, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 100, height } } });
const getHeight = (el: any) => flat(el.props.style).height;
const run = (ms: number) => act(() => void jest.advanceTimersByTime(ms));

describe('Collapse Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render the children', () => {
    const { getByText, getByTestId } = render(
      <Collapse open>
        <Text>Content</Text>
      </Collapse>,
    );
    expect(getByText('Content')).toBeTruthy();
    expect(getByTestId('collapse')).toBeTruthy();
  });

  it('should forward the ref', () => {
    const ref = React.createRef<View>();
    render(<Collapse ref={ref} open />);
    expect(ref.current).toBeTruthy();
  });

  describe('state', () => {
    it('should be collapsed by default and expose the expanded state', () => {
      const { getByTestId } = render(<Collapse />);
      const root = getByTestId('collapse');
      expect(getHeight(root)).toBe(0);
      expect(root.props.accessibilityState).toEqual({ expanded: false });
      expect(root.props.accessibilityElementsHidden).toBe(true);
      expect(root.props.importantForAccessibility).toBe('no-hide-descendants');
      expect(flat(root.props.style).overflow).toBe('hidden');
    });

    it('should be expanded to the content height when open on mount', () => {
      const { getByTestId } = render(<Collapse open />);
      layoutContent(getByTestId('collapse-content'), 120);
      expect(getHeight(getByTestId('collapse'))).toBe(120);
      expect(getByTestId('collapse').props.accessibilityElementsHidden).toBe(false);
    });

    it('should support the isOpen alias and let open win', () => {
      const { getByTestId, rerender } = render(<Collapse isOpen />);
      layoutContent(getByTestId('collapse-content'), 80);
      expect(getHeight(getByTestId('collapse'))).toBe(80);
      rerender(<Collapse isOpen open={false} />);
      run(400);
      expect(getHeight(getByTestId('collapse'))).toBe(0);
    });

    it('should keep the collapsed height visible', () => {
      const { getByTestId } = render(<Collapse collapsedHeight={30} />);
      layoutContent(getByTestId('collapse-content'), 100);
      expect(getHeight(getByTestId('collapse'))).toBe(30);
      expect(getByTestId('collapse').props.accessibilityElementsHidden).toBe(false);
    });

    it('should not shrink below the collapsed height and ignore invalid ones', () => {
      const { getByTestId } = render(<Collapse open collapsedHeight={50} />);
      layoutContent(getByTestId('collapse-content'), 20);
      expect(getHeight(getByTestId('collapse'))).toBe(50);
    });

    it.each([-5, NaN])('should ignore the invalid collapsed height %s', collapsedHeight => {
      const { getByTestId } = render(<Collapse collapsedHeight={collapsedHeight} />);
      expect(getHeight(getByTestId('collapse'))).toBe(0);
    });
  });

  describe('animation', () => {
    it('should animate to the content height and call onToggleEnd when expanded', () => {
      const onToggleEnd = jest.fn();
      const { getByTestId, rerender } = render(<Collapse onToggleEnd={onToggleEnd} />);
      layoutContent(getByTestId('collapse-content'), 100);
      expect(onToggleEnd).not.toHaveBeenCalled();

      rerender(<Collapse open onToggleEnd={onToggleEnd} />);
      run(100);
      const midHeight = getHeight(getByTestId('collapse'));
      expect(midHeight).toBeGreaterThan(0);
      expect(midHeight).toBeLessThan(100);
      expect(onToggleEnd).not.toHaveBeenCalled();

      run(400);
      expect(getHeight(getByTestId('collapse'))).toBe(100);
      expect(onToggleEnd).toHaveBeenCalledTimes(1);
      expect(onToggleEnd).toHaveBeenCalledWith(true);
    });

    it('should collapse and call onToggleEnd with false', () => {
      const onToggleEnd = jest.fn();
      const { getByTestId, rerender } = render(<Collapse open onToggleEnd={onToggleEnd} />);
      layoutContent(getByTestId('collapse-content'), 100);

      rerender(<Collapse open={false} onToggleEnd={onToggleEnd} />);
      run(400);
      expect(getHeight(getByTestId('collapse'))).toBe(0);
      expect(onToggleEnd).toHaveBeenCalledWith(false);
    });

    it('should use the duration prop', () => {
      const onToggleEnd = jest.fn();
      const { rerender } = render(<Collapse duration={1000} onToggleEnd={onToggleEnd} />);
      rerender(<Collapse open duration={1000} onToggleEnd={onToggleEnd} />);
      run(900);
      expect(onToggleEnd).not.toHaveBeenCalled();
      run(200);
      expect(onToggleEnd).toHaveBeenCalledTimes(1);
    });

    it('should default to 300ms for material and 250ms for iOS', () => {
      const material = jest.fn();
      const ios = jest.fn();
      const { rerender } = render(<Collapse onToggleEnd={material} />);
      rerender(<Collapse open onToggleEnd={material} />);
      run(250);
      expect(material).not.toHaveBeenCalled();
      run(100);
      expect(material).toHaveBeenCalledTimes(1);

      const second = render(<Collapse design="ios" onToggleEnd={ios} />);
      second.rerender(<Collapse design="ios" open onToggleEnd={ios} />);
      run(260);
      expect(ios).toHaveBeenCalledTimes(1);
    });

    it('should fall back to the default duration for invalid values', () => {
      const onToggleEnd = jest.fn();
      const { rerender } = render(<Collapse duration={-1} onToggleEnd={onToggleEnd} />);
      rerender(<Collapse duration={-1} open onToggleEnd={onToggleEnd} />);
      run(400);
      expect(onToggleEnd).toHaveBeenCalledTimes(1);
    });

    it('should not call onToggleEnd for an interrupted animation', () => {
      const onToggleEnd = jest.fn();
      const { rerender } = render(<Collapse onToggleEnd={onToggleEnd} />);
      rerender(<Collapse open onToggleEnd={onToggleEnd} />);
      run(100);
      rerender(<Collapse open={false} onToggleEnd={onToggleEnd} />);
      run(400);
      expect(onToggleEnd).toHaveBeenCalledTimes(1);
      expect(onToggleEnd).toHaveBeenCalledWith(false);
    });

    it('should not throw when unmounted during an animation', () => {
      const { rerender, unmount } = render(<Collapse />);
      rerender(<Collapse open />);
      unmount();
      expect(() => run(400)).not.toThrow();
    });

    it('should track the content height changes while open', () => {
      const { getByTestId } = render(<Collapse open />);
      layoutContent(getByTestId('collapse-content'), 50);
      layoutContent(getByTestId('collapse-content'), 90);
      expect(getHeight(getByTestId('collapse'))).toBe(90);
    });
  });

  describe('unmountOnExit', () => {
    it('should not mount the children while closed', () => {
      const { queryByText } = render(
        <Collapse unmountOnExit>
          <Text>Content</Text>
        </Collapse>,
      );
      expect(queryByText('Content')).toBeNull();
    });

    it('should mount on open and unmount after the collapse animation', () => {
      const onToggleEnd = jest.fn();
      const child = <Text>Content</Text>;
      const { queryByText, rerender } = render(
        <Collapse unmountOnExit onToggleEnd={onToggleEnd}>
          {child}
        </Collapse>,
      );

      rerender(
        <Collapse unmountOnExit open onToggleEnd={onToggleEnd}>
          {child}
        </Collapse>,
      );
      expect(queryByText('Content')).toBeTruthy();
      run(400);

      rerender(
        <Collapse unmountOnExit open={false} onToggleEnd={onToggleEnd}>
          {child}
        </Collapse>,
      );
      expect(queryByText('Content')).toBeTruthy();
      run(400);
      expect(queryByText('Content')).toBeNull();
      expect(onToggleEnd).toHaveBeenLastCalledWith(false);
    });

    it('should keep the children mounted when open on mount', () => {
      const { getByText } = render(
        <Collapse unmountOnExit open>
          <Text>Content</Text>
        </Collapse>,
      );
      expect(getByText('Content')).toBeTruthy();
    });

    it('should keep the children mounted without unmountOnExit', () => {
      const { getByText } = render(
        <Collapse>
          <Text>Hidden</Text>
        </Collapse>,
      );
      expect(getByText('Hidden')).toBeTruthy();
    });
  });

  describe('styles and design', () => {
    it('should apply style, contentStyle, sx and testID', () => {
      const { getByTestId } = render(
        <Collapse testID="panel" style={{ margin: 3 }} contentStyle={{ padding: 7 }} sx={{ p: 4 }} />,
      );
      expect(flat(getByTestId('panel').props.style)).toEqual(expect.objectContaining({ margin: 3 }));
      expect(flat(getByTestId('panel').props.style).padding).toBeDefined();
      expect(flat(getByTestId('panel-content').props.style)).toEqual(
        expect.objectContaining({ padding: 7, position: 'absolute' }),
      );
    });

    it('should use the iOS easing from the design prop and the ThemeProvider and let the prop win', () => {
      const onIOS = jest.fn();
      const onMaterial = jest.fn();
      const { rerender } = render(<Collapse onToggleEnd={onIOS} />, { themeProps: { design: 'ios' } });
      rerender(<Collapse open onToggleEnd={onIOS} />);
      run(255);
      expect(onIOS).toHaveBeenCalledTimes(1);

      const material = render(<Collapse design="material" onToggleEnd={onMaterial} />, { themeProps: { design: 'ios' } });
      material.rerender(<Collapse design="material" open onToggleEnd={onMaterial} />);
      run(255);
      expect(onMaterial).not.toHaveBeenCalled();
      run(100);
      expect(onMaterial).toHaveBeenCalledTimes(1);
    });

    it('should use the material accelerate curve when collapsing', () => {
      const { getByTestId, rerender } = render(<Collapse open />);
      layoutContent(getByTestId('collapse-content'), 100);
      rerender(<Collapse open={false} />);
      run(60);
      expect(getHeight(getByTestId('collapse'))).toBeGreaterThan(90);
      run(400);
      expect(getHeight(getByTestId('collapse'))).toBe(0);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', version => {
      const { getByText } = render(
        <Collapse open>
          <Text>Dark</Text>
        </Collapse>,
        { themeProps: { mode: 'dark', themeVersion: version } },
      );
      expect(getByText('Dark')).toBeTruthy();
    });
  });
});

describe('Collapse motion', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('should skip the animation when reduce motion is enabled', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const { getByTestId, rerender } = render(<Collapse open={false} />);
    await act(async () => {});
    layoutContent(getByTestId('collapse-content'), 100);

    rerender(<Collapse open />);

    expect(getHeight(getByTestId('collapse'))).toBe(100);
  });
});
