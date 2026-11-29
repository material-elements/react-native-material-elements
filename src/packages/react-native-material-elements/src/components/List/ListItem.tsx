import React, { useMemo, useState } from 'react';
import { GestureResponderEvent, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { useRestyle, useThemedProps } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector, useThemeListItemConfigSelector } from '../../libraries';
import { merge } from '../../utils';
import { Box } from '../Box';
import { BaseButton } from '../Button/BaseButton';
import { iosListItemContainerStyles, iosListStyles, listItemContainerStyles, styles } from './List.style';
import { ListItemProps } from './List.types';
import { BOTTOM_LARGE_SPACING, BOTTOM_MEDIUM_SPACING, BOTTOM_SMALL_SPACING } from './constants';

export const ListItem = React.forwardRef<View, ListItemProps>(
  (
    {
      children,
      style,
      startAdornment,
      startAdornmentContainerStyles,
      endAdornment,
      endAdornmentContainerStyles,
      listContainerStyles,
      selected,
      selectedColor,
      outlineColor,
      disableRipple,
      listItemContainerTestId,
      softRadius = false,
      showDefaultBg = false,
      actionType = 'list',
      bottomSpacingType = 'medium',
      disableBottomSpacing = false,
      overrideRootBottomSpacing = false,
      showOutline = false,
      outlineWidth = 0.5,
      design,
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const listItemThemeConfig = useThemeListItemConfigSelector();
    const { getStyleFromProps } = useRestyle(props);
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const [pressed, setPressed] = useState(false);

    const buttonProps = isIOS
      ? {
          ...props,
          accessibilityState: { selected: !!selected, ...props.accessibilityState },
          // The row draws its own gray highlight, so the BaseButton opacity feedback is opted out
          design: 'material' as const,
          disableRipple: true,
          disableScaleAnimation: true,
          fullWidth: true,
          onPressIn: (event: GestureResponderEvent) => {
            setPressed(true);
            props.onPressIn?.(event);
          },
          onPressOut: (event: GestureResponderEvent) => {
            setPressed(false);
            props.onPressOut?.(event);
          },
        }
      : { disableRipple, ...props, accessibilityState: { selected: !!selected, ...props.accessibilityState } };

    const { startAdornment: startThemedAdornment, endAdornment: endThemedAdornment } = useThemedProps({
      startAdornment,
      endAdornment,
    });

    const listItemSelectedColor = selectedColor ?? listItemThemeConfig?.selectedColor;
    const listItemOutlineColor = outlineColor ?? listItemThemeConfig?.outlineColor;

    const listItemDisableBottomSpacing = () => {
      if (overrideRootBottomSpacing) {
        return disableBottomSpacing;
      }
      return listItemThemeConfig?.disableBottomSpacing ?? disableBottomSpacing;
    };

    const mergeEndAdornmentContainerStyles = useMemo(() => {
      return merge(listItemThemeConfig?.endAdornmentContainerStyles, endAdornmentContainerStyles);
    }, [listItemThemeConfig?.endAdornmentContainerStyles, endAdornmentContainerStyles]);

    const mergeStartAdornmentContainerStyles = useMemo(() => {
      return merge(listItemThemeConfig?.startAdornmentContainerStyles, startAdornmentContainerStyles);
    }, [listItemThemeConfig?.startAdornmentContainerStyles, startAdornmentContainerStyles]);

    const containerStyles = useMemo(
      () =>
        isIOS
          ? iosListItemContainerStyles({
              colors: iosColors,
              selected,
              selectedColor: listItemSelectedColor,
              pressed,
              disabled: props.disabled,
              showOutline,
              outlineWidth,
              outlineColor: listItemOutlineColor,
              showDefaultBg,
              softRadius,
            })
          : listItemContainerStyles({
              selected,
              colors: themeColors,
              selectedColor: listItemSelectedColor,
              showOutline,
              outlineWidth,
              outlineColor: listItemOutlineColor,
              showDefaultBg,
              softRadius: softRadius,
            }),
      [
        isIOS,
        iosColors,
        pressed,
        props.disabled,
        selected,
        themeColors,
        listItemSelectedColor,
        showOutline,
        outlineWidth,
        listItemOutlineColor,
        showDefaultBg,
        softRadius,
      ],
    );

    const spacingStyles = useMemo(() => {
      if (listItemDisableBottomSpacing()) {
        return { marginBottom: 'auto' } as ViewStyle;
      }

      const spacingMap = {
        small: BOTTOM_SMALL_SPACING,
        medium: BOTTOM_MEDIUM_SPACING,
        large: BOTTOM_LARGE_SPACING,
      };

      return {
        marginBottom: spacingMap[bottomSpacingType] ?? 10,
      } as ViewStyle;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [bottomSpacingType, listItemThemeConfig?.disableBottomSpacing, overrideRootBottomSpacing, disableBottomSpacing]);

    const renderAdornment = (type: 'start' | 'end', adornment?: React.ReactNode) => {
      if (!adornment) {
        return null;
      }

      const isStartAdornment = type === 'start';
      const adornmentStyles = isStartAdornment ? mergeStartAdornmentContainerStyles : mergeEndAdornmentContainerStyles;

      const iosAdornmentStyles: StyleProp<ViewStyle> = isIOS
        ? [
            isStartAdornment ? iosListStyles.startAdornment : iosListStyles.endAdornment,
            !isStartAdornment && actionType === 'list' && { paddingEnd: 16 },
          ]
        : undefined;

      return <Box style={StyleSheet.flatten([styles.adornment, iosAdornmentStyles, adornmentStyles])}>{adornment}</Box>;
    };

    const renderListItem = () => {
      if (actionType === 'list') {
        return (
          <View style={[styles.flexContainer, styles.listItemInnerContainer, ...(isIOS ? [iosListStyles.row] : [])]}>
            {renderAdornment('start', startThemedAdornment)}
            <Box sx={{ f: 1 }}>
              <BaseButton
                style={[
                  styles.baseButton,
                  ...(isIOS ? [iosListStyles.rowButton] : []),
                  listItemThemeConfig?.style,
                  getStyleFromProps(),
                  style,
                ]}
                {...buttonProps}>
                <View style={[styles.flexContainer]}>{children}</View>
              </BaseButton>
            </Box>
            {renderAdornment('end', endThemedAdornment)}
          </View>
        );
      } else if (actionType === 'root') {
        return (
          <Box sx={{ f: 1 }}>
            <BaseButton
              style={[
                styles.baseButton,
                ...(isIOS ? [iosListStyles.rowButton] : []),
                ...(isIOS ? [iosListStyles.rootRowButton] : []),
                listItemThemeConfig?.style,
                getStyleFromProps(),
                style,
              ]}
              {...buttonProps}>
              <View style={[styles.flexContainer, ...(isIOS ? [iosListStyles.rootRowContent] : [])]}>
                {renderAdornment('start', startThemedAdornment)}
                {children}
                {renderAdornment('end', endThemedAdornment)}
              </View>
            </BaseButton>
          </Box>
        );
      } else {
        return null;
      }
    };

    return (
      <Box
        style={[
          styles.listItemContainer,
          spacingStyles,
          containerStyles,
          listItemThemeConfig?.listContainerStyles,
          listContainerStyles,
        ]}
        ref={ref}
        testID={listItemContainerTestId}>
        {renderListItem()}
      </Box>
    );
  },
);
