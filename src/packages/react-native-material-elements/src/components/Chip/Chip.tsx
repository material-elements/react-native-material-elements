import React from 'react';
import { View } from 'react-native';
import { useDesign } from '../../libraries';
import { Box } from '../Box';
import { BaseButton } from '../Button/BaseButton';
import { ChipProps } from './Chip.types';
import { ChipIcons } from './ChipIcons';
import { ChipLabel } from './ChipLabel';
import { useChipStyles } from './useChipStyles';

const ICON_WRAPPER_PROPS = { pointerEvents: 'auto' } as const;

export const Chip = React.forwardRef<View, ChipProps>(
  (
    {
      label,
      disabled,
      style,
      chipWrapperContainerStyles,
      labelColor,
      startIcon,
      endIcon,
      startIconProps,
      endIconProps,
      children,
      activeLabelColor,
      backgroundColor,
      activeBackgroundColor,
      isActive = false,
      variant = 'filled',
      color = 'primary',
      square,
      syncBorderAndLabelColor,
      labelStyles,
      design,
      accessibilityLabel,
      accessibilityState,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const { baseButtonStyle, wrapperStyle } = useChipStyles({
      variant,
      disabled,
      color,
      isActive,
      backgroundColor,
      activeBackgroundColor,
      style,
      chipWrapperContainerStyles,
      isIOS,
      square,
    });

    const labelNode = (
      <ChipLabel
        label={label}
        labelColor={labelColor}
        activeLabelColor={activeLabelColor}
        isActive={isActive}
        color={color}
        syncBorderAndLabelColor={syncBorderAndLabelColor}
        labelStyles={labelStyles}
        isIOS={isIOS}
        isOutlinedVariant={variant === 'outlined'}
      />
    );
    const showIcons = Boolean(startIcon || endIcon) && !children;

    return (
      <BaseButton
        disabled={disabled}
        disableRipple={true}
        design={design}
        scaleAnimationValue={0.98}
        style={baseButtonStyle}
        ref={ref}
        componentWrapperProps={showIcons ? ICON_WRAPPER_PROPS : undefined}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ selected: isActive, disabled: !!disabled, ...accessibilityState }}
        {...props}>
        <Box style={wrapperStyle}>
          {showIcons ? (
            <ChipIcons
              startIcon={startIcon}
              endIcon={endIcon}
              startIconProps={startIconProps}
              endIconProps={endIconProps}
              labelNode={label && labelNode}
            />
          ) : (
            children ?? labelNode
          )}
        </Box>
      </BaseButton>
    );
  },
);

Chip.displayName = 'Chip';
