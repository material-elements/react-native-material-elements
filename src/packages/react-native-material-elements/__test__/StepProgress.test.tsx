import React from 'react';
import { Text, View } from 'react-native';
import { StepProgress, StepProgressStep } from '../src';
import { fireEvent, render, within } from './test-utils';

const flat = (style: any) => (Array.isArray(style) ? Object.assign({}, ...style.flat(5).filter(Boolean)) : style) as any;

const steps: StepProgressStep[] = [
  { label: 'Account', description: 'Create your account' },
  { label: 'Profile' },
  { label: 'Payment', description: 'Add a card' },
  { label: 'Done' },
];

describe('StepProgress Component', () => {
  it('should render every step with its label and description', () => {
    const { getByTestId, queryByTestId } = render(<StepProgress steps={steps} />);
    expect(getByTestId('step-progress')).toBeTruthy();
    steps.forEach((step, index) => {
      expect(within(getByTestId(`step-progress-label-${index}`)).getByText(step.label)).toBeTruthy();
    });
    expect(getByTestId('step-progress-description-0')).toBeTruthy();
    expect(queryByTestId('step-progress-description-1')).toBeNull();
  });

  it('should forward the ref', () => {
    const ref = React.createRef<View>();
    render(<StepProgress ref={ref} steps={steps} />);
    expect(ref.current).toBeInstanceOf(View);
  });

  it('should render nothing but the container without steps', () => {
    const { getByTestId, queryByTestId } = render(<StepProgress steps={[]} />);
    expect(getByTestId('step-progress').props.accessibilityValue).toEqual({ min: 1, max: 0, now: 1 });
    expect(queryByTestId('step-progress-step-0')).toBeNull();
  });

  describe('states', () => {
    it('should complete the steps before the active step', () => {
      const { getByTestId, queryByTestId, getByText } = render(<StepProgress steps={steps} activeStep={2} />);
      expect(getByTestId('step-progress-check-0')).toBeTruthy();
      expect(getByTestId('step-progress-check-1')).toBeTruthy();
      expect(queryByTestId('step-progress-check-2')).toBeNull();
      expect(getByText('3')).toBeTruthy();
      expect(getByText('4')).toBeTruthy();
      expect(getByTestId('step-progress-step-2').props.accessibilityLabel).toBe('Payment, Add a card, step 3 of 4, current');
      expect(getByTestId('step-progress-step-3').props.accessibilityLabel).toBe('Done, step 4 of 4, pending');
      expect(getByTestId('step-progress-step-0').props.accessibilityLabel).toContain('completed');
      expect(getByTestId('step-progress-step-2').props.accessibilityState.selected).toBe(true);
    });

    it('should complete every step with the completed prop or an out of range active step', () => {
      const { queryByTestId, rerender } = render(<StepProgress steps={steps} completed />);
      expect(steps.every((_, i) => queryByTestId(`step-progress-check-${i}`))).toBe(true);
      rerender(<StepProgress steps={steps} activeStep={steps.length} />);
      expect(steps.every((_, i) => queryByTestId(`step-progress-check-${i}`))).toBe(true);
    });

    it('should complete a single step', () => {
      const { getByTestId, queryByTestId } = render(
        <StepProgress steps={[{ label: 'A' }, { label: 'B', completed: true }]} activeStep={0} />,
      );
      expect(queryByTestId('step-progress-check-0')).toBeNull();
      expect(getByTestId('step-progress-check-1')).toBeTruthy();
    });

    it('should render the error state with the error color', () => {
      const { getByTestId, getByText, queryByTestId } = render(
        <StepProgress steps={[{ label: 'A' }, { label: 'B', error: true }]} activeStep={1} errorColor="orange" />,
      );
      expect(getByText('!')).toBeTruthy();
      expect(queryByTestId('step-progress-check-1')).toBeNull();
      expect(flat(getByTestId('step-progress-marker-1').props.style).backgroundColor).toBe('orange');
      expect(flat(getByTestId('step-progress-label-1').props.style).color).toBe('orange');
      expect(getByTestId('step-progress-step-1').props.accessibilityLabel).toContain('error');
    });

    it('should let the error state win over completed steps', () => {
      const { getByText, queryByTestId } = render(
        <StepProgress steps={[{ label: 'A', error: true }, { label: 'B' }]} activeStep={1} />,
      );
      expect(getByText('!')).toBeTruthy();
      expect(queryByTestId('step-progress-check-0')).toBeNull();
    });

    it('should render custom icons for pending and active steps only', () => {
      const icon = jest.fn(() => <Text>icon</Text>);
      const { getAllByText, queryByText } = render(
        <StepProgress steps={[{ label: 'A', icon }, { label: 'B', icon: <Text>node</Text> }, { label: 'C' }]} activeStep={1} />,
      );
      expect(queryByText('1')).toBeNull();
      expect(getAllByText('node')).toHaveLength(1);
      expect(queryByText('icon')).toBeNull();
      expect(icon).toHaveBeenCalledWith('completed');
    });

    it('should fall back to the step number when the icon is null', () => {
      const { getByText } = render(<StepProgress steps={[{ label: 'A', icon: null }]} />);
      expect(getByText('1')).toBeTruthy();
    });

    it('should treat an invalid active step as the first step', () => {
      const { getByTestId } = render(<StepProgress steps={steps} activeStep={NaN} />);
      expect(getByTestId('step-progress-step-0').props.accessibilityState.selected).toBe(true);
    });
  });

  describe('connectors', () => {
    it('should render a connector between steps only and fill the completed ones', () => {
      const { getByTestId, queryByTestId } = render(<StepProgress steps={steps} activeStep={2} color="red" />);
      expect(queryByTestId('step-progress-connector-3')).toBeNull();
      expect(flat(getByTestId('step-progress-connector-0').props.style).backgroundColor).toBe('red');
      expect(flat(getByTestId('step-progress-connector-1').props.style).backgroundColor).toBe('red');
      expect(flat(getByTestId('step-progress-connector-2').props.style).backgroundColor).not.toBe('red');
    });
  });

  describe('orientation', () => {
    it('should lay the steps out in a row by default', () => {
      const { getByTestId } = render(<StepProgress steps={steps} />);
      expect(flat(getByTestId('step-progress').props.style).flexDirection).toBe('row');
      expect(flat(getByTestId('step-progress-connector-0').props.style).position).toBe('absolute');
    });

    it('should stack the steps vertically', () => {
      const { getByTestId } = render(<StepProgress steps={steps} orientation="vertical" activeStep={1} />);
      expect(flat(getByTestId('step-progress').props.style).flexDirection).toBeUndefined();
      expect(flat(getByTestId('step-progress-step-0').props.style).flexDirection).toBe('row');
      const connector = flat(getByTestId('step-progress-connector-0').props.style);
      expect(connector.flex).toBe(1);
      expect(connector.position).toBeUndefined();
      expect(flat(getByTestId('step-progress-label-0').props.style).lineHeight).toBe(24);
    });
  });

  describe('onStepPress', () => {
    it('should call onStepPress with the index and step', () => {
      const onStepPress = jest.fn();
      const { getByTestId } = render(<StepProgress steps={steps} onStepPress={onStepPress} />);
      fireEvent.press(getByTestId('step-progress-step-2'));
      expect(onStepPress).toHaveBeenCalledWith(2, steps[2]);
      expect(getByTestId('step-progress-step-2').props.accessibilityRole).toBe('button');
    });

    it('should not press disabled steps or when no handler is given', () => {
      const onStepPress = jest.fn();
      const { getByTestId, rerender } = render(
        <StepProgress steps={[{ label: 'A' }, { label: 'B', disabled: true }]} onStepPress={onStepPress} />,
      );
      fireEvent.press(getByTestId('step-progress-step-1'));
      expect(onStepPress).not.toHaveBeenCalled();
      expect(flat(getByTestId('step-progress-step-1').props.style).opacity).toBe(0.38);
      expect(getByTestId('step-progress-step-1').props.accessibilityState.disabled).toBe(true);

      rerender(<StepProgress steps={steps} />);
      expect(getByTestId('step-progress-step-0').props.accessibilityRole).toBeUndefined();
    });
  });

  describe('style', () => {
    it('should apply style, sx and the progress accessibility value', () => {
      const { getByTestId } = render(<StepProgress steps={steps} activeStep={1} style={{ margin: 5 }} sx={{ p: 4 }} />);
      const root = getByTestId('step-progress');
      expect(flat(root.props.style)).toEqual(expect.objectContaining({ margin: 5 }));
      expect(flat(root.props.style).padding).toBeDefined();
      expect(root.props.accessibilityValue).toEqual({ min: 1, max: 4, now: 2 });
    });
  });

  describe('design', () => {
    it('should render the material stepper by default', () => {
      const { getByTestId } = render(<StepProgress steps={steps} activeStep={1} />);
      expect(flat(getByTestId('step-progress-marker-1').props.style)).toEqual(expect.objectContaining({ width: 24, height: 24 }));
      expect(flat(getByTestId('step-progress-connector-0').props.style).height).toBe(2);
    });

    it('should render systemBlue 28pt markers and thin connectors in the iOS design', () => {
      const { getByTestId } = render(<StepProgress design="ios" steps={steps} activeStep={1} />);
      const marker = flat(getByTestId('step-progress-marker-1').props.style);
      expect(marker).toEqual(expect.objectContaining({ width: 28, height: 28, backgroundColor: '#007AFF' }));
      expect(flat(getByTestId('step-progress-connector-0').props.style).height).toBe(1);
      expect(flat(getByTestId('step-progress-marker-3').props.style).backgroundColor).toBe('rgba(120,120,128,0.2)');
    });

    it('should use the iOS press feedback', () => {
      const { getByTestId } = render(<StepProgress design="ios" steps={steps} onStepPress={jest.fn()} />);
      const step = getByTestId('step-progress-step-0');
      expect(step.props.accessibilityRole).toBe('button');
      expect(flat(step.props.style).opacity).toBeUndefined();
    });

    it('should dim disabled iOS steps to 0.4', () => {
      const { getByTestId } = render(<StepProgress design="ios" steps={[{ label: 'A', disabled: true }]} />);
      expect(flat(getByTestId('step-progress-step-0').props.style).opacity).toBe(0.4);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <StepProgress testID="themed" steps={steps} />
          <StepProgress testID="material" design="material" steps={steps} />
        </>,
        { themeProps: { design: 'ios' } },
      );
      expect(flat(getByTestId('themed-marker-0').props.style).width).toBe(28);
      expect(flat(getByTestId('material-marker-0').props.style).width).toBe(24);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', version => {
      const themeProps = { mode: 'dark', themeVersion: version } as const;
      const material = render(<StepProgress steps={steps} activeStep={2} orientation="vertical" />, { themeProps });
      const ios = render(<StepProgress design="ios" steps={steps} activeStep={2} />, { themeProps });
      expect(material.getByTestId('step-progress-marker-2')).toBeTruthy();
      expect(ios.getByTestId('step-progress-marker-2')).toBeTruthy();
    });
  });
});
