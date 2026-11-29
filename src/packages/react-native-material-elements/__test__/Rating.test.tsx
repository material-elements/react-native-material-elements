import React from 'react';
import { I18nManager, Text, View } from 'react-native';
import { Rating } from '../src';
import { act, fireEvent, render, within } from './test-utils';

const flat = (style: any) => (Array.isArray(style) ? Object.assign({}, ...style.flat(5).filter(Boolean)) : style) as any;
const pressStar = (el: any, locationX?: number) => fireEvent.press(el, { nativeEvent: { locationX } });
const fillWidth = (getByTestId: any, n: number, size = 32) => flat(getByTestId(`rating-star-${n}-fill`).props.style).width / size;

const setRTL = (isRTL: boolean) => {
  Object.defineProperty(I18nManager, 'isRTL', { configurable: true, get: () => isRTL });
};

describe('Rating accessibility and RTL', () => {
  afterEach(() => setRTL(false));

  it('should let consumer accessibility props win', () => {
    const { getByTestId } = render(<Rating accessibilityRole="progressbar" accessibilityState={{ busy: true }} />);

    expect(getByTestId('rating').props.accessibilityRole).toBe('progressbar');
    expect(getByTestId('rating').props.accessibilityState).toEqual(expect.objectContaining({ busy: true, disabled: false }));
  });

  it('should grow the stars to a 44 point touch target vertically', () => {
    const { getByTestId } = render(<Rating />);

    expect(getByTestId('rating-star-1').props.hitSlop).toEqual(expect.objectContaining({ top: 6, bottom: 6 }));
  });

  it.each([
    [false, 1],
    [true, 0.5],
  ])('should resolve half stars from the reading direction (isRTL: %s)', (isRTL, expected) => {
    setRTL(isRTL);
    const onChange = jest.fn();
    const { getByTestId } = render(<Rating precision={0.5} onChange={onChange} />);

    pressStar(getByTestId('rating-star-1'), 24);

    expect(onChange).toHaveBeenCalledWith(expected);
  });
});

describe('Rating Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render five empty stars by default', () => {
    const { getByTestId, queryByTestId, getAllByText } = render(<Rating />);
    expect(getByTestId('rating')).toBeTruthy();
    expect(getAllByText('★')).toHaveLength(5);
    expect(queryByTestId('rating-star-1-fill')).toBeNull();
    expect(getByTestId('rating').props.accessibilityValue).toEqual({ min: 0, max: 5, now: 0, text: '0 out of 5' });
  });

  it('should forward the ref', () => {
    const ref = React.createRef<View>();
    render(<Rating ref={ref} />);
    expect(ref.current).toBeInstanceOf(View);
  });

  describe('value', () => {
    it('should fill the stars for the value', () => {
      const { getByTestId, queryByTestId } = render(<Rating value={3} />);
      expect(fillWidth(getByTestId, 1)).toBe(1);
      expect(fillWidth(getByTestId, 3)).toBe(1);
      expect(queryByTestId('rating-star-4-fill')).toBeNull();
    });

    it('should render half stars with a 0.5 precision', () => {
      const { getByTestId } = render(<Rating value={2.5} precision={0.5} />);
      expect(fillWidth(getByTestId, 2)).toBe(1);
      expect(fillWidth(getByTestId, 3)).toBe(0.5);
    });

    it('should round the value to the precision and clamp it', () => {
      const { getByTestId, queryByTestId, rerender } = render(<Rating value={2.4} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(2);
      rerender(<Rating value={2.3} precision={0.5} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(2.5);
      rerender(<Rating value={42} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(5);
      rerender(<Rating value={-3} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(0);
      rerender(<Rating value={NaN} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(0);
      expect(queryByTestId('rating-star-1-fill')).toBeNull();
    });

    it('should use the default value when uncontrolled', () => {
      const { getByTestId } = render(<Rating defaultValue={4} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(4);
    });

    it('should render a custom number of stars and fall back for invalid maxes', () => {
      const { getAllByText, rerender } = render(<Rating max={3} />);
      expect(getAllByText('★')).toHaveLength(3);
      rerender(<Rating max={NaN} />);
      expect(getAllByText('★')).toHaveLength(5);
      rerender(<Rating max={0} />);
      expect(getAllByText('★')).toHaveLength(1);
      rerender(<Rating max={4.8} />);
      expect(getAllByText('★')).toHaveLength(4);
    });

    it('should treat unsupported precisions as 1', () => {
      const { getByTestId } = render(<Rating value={2.5} precision={0.25 as any} />);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(3);
    });
  });

  describe('interaction', () => {
    it('should update an uncontrolled rating and call onChange', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Rating onChange={onChange} />);
      pressStar(getByTestId('rating-star-4'));
      expect(onChange).toHaveBeenCalledWith(4);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(4);
    });

    it('should not change a controlled rating by itself', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Rating value={2} onChange={onChange} />);
      pressStar(getByTestId('rating-star-5'));
      expect(onChange).toHaveBeenCalledWith(5);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(2);
    });

    it('should select half values from the touch position', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Rating precision={0.5} onChange={onChange} />);
      pressStar(getByTestId('rating-star-3'), 4);
      expect(onChange).toHaveBeenLastCalledWith(2.5);
      pressStar(getByTestId('rating-star-3'), 20);
      expect(onChange).toHaveBeenLastCalledWith(3);
      pressStar(getByTestId('rating-star-1'));
      expect(onChange).toHaveBeenLastCalledWith(1);
    });

    it('should not call onChange for the current value unless allowClear is set', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = render(<Rating defaultValue={3} onChange={onChange} />);
      pressStar(getByTestId('rating-star-3'));
      expect(onChange).not.toHaveBeenCalled();
      rerender(<Rating defaultValue={3} onChange={onChange} allowClear />);
      pressStar(getByTestId('rating-star-3'));
      expect(onChange).toHaveBeenCalledWith(0);
      expect(getByTestId('rating').props.accessibilityValue.now).toBe(0);
    });

    it('should ignore presses when readOnly or disabled', () => {
      const onChange = jest.fn();
      const { getByTestId, rerender } = render(<Rating value={2} readOnly onChange={onChange} />);
      pressStar(getByTestId('rating-star-4'));
      rerender(<Rating value={2} disabled onChange={onChange} />);
      pressStar(getByTestId('rating-star-4'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should animate the material press feedback and keep the iOS press feedback as opacity', () => {
      const { getByTestId, rerender } = render(<Rating />);
      const star = getByTestId('rating-star-2');
      fireEvent(star, 'pressIn');
      fireEvent(star, 'pressOut');
      expect(flat(star.props.style)?.opacity).toBeUndefined();

      rerender(<Rating design="ios" />);
      const iosStar = getByTestId('rating-star-2');
      const event = { nativeEvent: { touches: [] }, persist: jest.fn(), currentTarget: { measure: jest.fn() } };
      act(() => {
        iosStar.props.onResponderGrant(event);
        jest.runAllTimers();
      });
      expect(flat(getByTestId('rating-star-2').props.style).opacity).toBe(0.3);
      act(() => {
        iosStar.props.onResponderRelease(event);
        jest.runAllTimers();
      });
      expect(flat(getByTestId('rating-star-2').props.style)?.opacity).toBeUndefined();
    });
  });

  describe('accessibility', () => {
    const action = (el: any, actionName: string) => fireEvent(el, 'accessibilityAction', { nativeEvent: { actionName } });

    it('should be adjustable when interactive and an image when readOnly', () => {
      const { getByTestId, rerender } = render(<Rating accessibilityLabel="Quality" />);
      expect(getByTestId('rating').props.accessibilityRole).toBe('adjustable');
      expect(getByTestId('rating').props.accessibilityLabel).toBe('Quality');
      expect(getByTestId('rating').props.accessibilityActions).toHaveLength(2);
      rerender(<Rating readOnly />);
      expect(getByTestId('rating').props.accessibilityRole).toBe('image');
      expect(getByTestId('rating').props.accessibilityActions).toBeUndefined();
    });

    it('should increment and decrement by the precision', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Rating defaultValue={2} precision={0.5} onChange={onChange} />);
      act(() => action(getByTestId('rating'), 'increment'));
      expect(onChange).toHaveBeenLastCalledWith(2.5);
      act(() => action(getByTestId('rating'), 'decrement'));
      expect(onChange).toHaveBeenLastCalledWith(2);
      act(() => action(getByTestId('rating'), 'activate'));
      expect(onChange).toHaveBeenCalledTimes(2);
    });

    it('should stay within 0 and max', () => {
      const onChange = jest.fn();
      const { getByTestId } = render(<Rating defaultValue={5} onChange={onChange} />);
      act(() => action(getByTestId('rating'), 'increment'));
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('appearance', () => {
    it('should render custom icons', () => {
      const icon = jest.fn(({ index }) => <Text>{`full-${index}`}</Text>);
      const emptyIcon = jest.fn(({ index }) => <Text>{`empty-${index}`}</Text>);
      const { getByText, queryByText } = render(
        <Rating max={2} value={1} size={20} color="red" emptyColor="gray" icon={icon} emptyIcon={emptyIcon} />,
      );
      expect(getByText('full-0')).toBeTruthy();
      expect(queryByText('full-1')).toBeNull();
      expect(getByText('empty-0')).toBeTruthy();
      expect(getByText('empty-1')).toBeTruthy();
      expect(icon).toHaveBeenCalledWith({ index: 0, size: 20, color: 'red' });
      expect(emptyIcon).toHaveBeenCalledWith({ index: 1, size: 20, color: 'gray' });
    });

    it('should apply size, colors, gap, style and sx', () => {
      const { getByTestId, getAllByText } = render(
        <Rating value={1} size={40} color="red" emptyColor="gray" gap={12} style={{ margin: 2 }} sx={{ p: 4 }} />,
      );
      const stars = getAllByText('★');
      expect(flat(stars[0].props.style)).toEqual(expect.objectContaining({ fontSize: 40, color: 'gray' }));
      expect(within(getByTestId('rating-star-1-fill')).getByText('★').props.style).toEqual(
        expect.arrayContaining([expect.objectContaining({ color: 'red' })]),
      );
      const root = flat(getByTestId('rating').props.style);
      expect(root).toEqual(expect.objectContaining({ gap: 12, margin: 2 }));
      expect(root.padding).toBeDefined();
    });

    it('should dim a disabled rating', () => {
      const { getByTestId } = render(<Rating disabled />);
      expect(flat(getByTestId('rating').props.style).opacity).toBe(0.38);
    });
  });

  describe('design', () => {
    it('should use amber stars of size 32 in the material design', () => {
      const { getByTestId, getAllByText } = render(<Rating value={1} />);
      expect(flat(getAllByText('★')[0].props.style).fontSize).toBe(32);
      expect(getByTestId('rating-star-1-fill')).toBeTruthy();
    });

    it('should use yellow stars of size 28 and dim to 0.4 in the iOS design', () => {
      const { getByTestId, getAllByText } = render(<Rating design="ios" value={1} disabled />);
      expect(flat(getAllByText('★')[0].props.style).fontSize).toBe(28);
      expect(flat(within(getByTestId('rating-star-1-fill')).getByText('★').props.style).color).toBe('#FFCC00');
      expect(flat(getByTestId('rating').props.style).opacity).toBe(0.4);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getAllByText } = render(
        <>
          <Rating testID="themed" />
          <Rating testID="material" design="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );
      const stars = getAllByText('★');
      expect(flat(stars[0].props.style).fontSize).toBe(28);
      expect(flat(stars[5].props.style).fontSize).toBe(32);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', version => {
      const themeProps = { mode: 'dark', themeVersion: version } as const;
      const material = render(<Rating value={2} />, { themeProps });
      const ios = render(<Rating value={2} design="ios" />, { themeProps });
      expect(material.getByTestId('rating-star-2-fill')).toBeTruthy();
      expect(ios.getByTestId('rating-star-2-fill')).toBeTruthy();
    });
  });
});
