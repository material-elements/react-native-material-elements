import React, { useMemo } from 'react';
import { GestureResponderEvent, Pressable, StyleSheet, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeCheckBoxConfigSelector } from '../../libraries';
import { merge } from '../../utils';
import { Text } from '../Typography';
import { Design } from '../../libraries/themes/design';
import { CheckBoxProps } from './CheckBox.types';

type CheckBoxAdornmentProps = Pick<
  CheckBoxProps,
  | 'adornment'
  | 'adornmentContainerStyles'
  | 'labelContainerStyles'
  | 'label'
  | 'subLabel'
  | 'labelStyles'
  | 'subLabelStyles'
  | 'actionType'
  | 'adornmentType'
  | 'onPress'
  | 'disabled'
  | 'design'
> & {
  position: 'start' | 'end';
  testID?: string;
};

type CheckBoxLabelsProps = Pick<CheckBoxProps, 'label' | 'subLabel' | 'labelStyles' | 'subLabelStyles'> & { design: Design };

const CheckBoxLabels: React.FC<CheckBoxLabelsProps> = ({ label, subLabel, labelStyles, subLabelStyles, design }) => {
  const isIOS = design === 'ios';
  const iosColors = useIOSColors();
  const config = useThemeCheckBoxConfigSelector();

  return (
    <React.Fragment>
      <Text design={design} variation={isIOS ? 'body1' : 'h4'} style={StyleSheet.flatten([config?.labelStyles, labelStyles])}>
        {label}
      </Text>
      {subLabel && (
        <Text
          design={design}
          variation="h5"
          color={isIOS ? iosColors.secondaryLabel : undefined}
          style={StyleSheet.flatten([config?.subLabelStyles, subLabelStyles])}>
          {subLabel}
        </Text>
      )}
    </React.Fragment>
  );
};

type ContainerStyleOptions = Pick<CheckBoxProps, 'adornmentContainerStyles' | 'labelContainerStyles'> & {
  hasAdornment: boolean;
  isIOS: boolean;
};

const useAdornmentContainerStyle = ({
  hasAdornment,
  isIOS,
  adornmentContainerStyles,
  labelContainerStyles,
}: ContainerStyleOptions) => {
  const config = useThemeCheckBoxConfigSelector();
  const mergedAdornmentStyles = useMemo(
    () => merge(config?.adornmentContainerStyles, adornmentContainerStyles),
    [config?.adornmentContainerStyles, adornmentContainerStyles],
  );
  const mergedLabelStyles = useMemo(
    () => merge(config?.labelContainerStyles, labelContainerStyles),
    [config?.labelContainerStyles, labelContainerStyles],
  );

  return StyleSheet.flatten([
    styles.adornmentContainer,
    isIOS && styles.iosAdornmentContainer,
    hasAdornment ? mergedAdornmentStyles : mergedLabelStyles,
  ]);
};

const iosPressableStyle = ({ pressed }: { pressed: boolean }) => ({ opacity: pressed ? IOS_PRESSED_OPACITY : 1 });

export const CheckBoxAdornment: React.FC<CheckBoxAdornmentProps> = ({
  adornment,
  adornmentContainerStyles,
  labelContainerStyles,
  label,
  subLabel,
  labelStyles,
  subLabelStyles,
  actionType = 'root',
  adornmentType = 'end',
  onPress,
  disabled,
  design,
  position,
  testID,
}) => {
  const resolvedDesign = useDesign(design);
  const isIOS = resolvedDesign === 'ios';
  const { adornment: themedAdornment } = useThemedProps({ adornment });

  const hasAdornment = Boolean(themedAdornment);
  const containerStyle = useAdornmentContainerStyle({ hasAdornment, isIOS, adornmentContainerStyles, labelContainerStyles });

  if (adornmentType !== position || !(hasAdornment || label || subLabel)) {
    return null;
  }

  const onElementPress = (event: GestureResponderEvent) => {
    if (typeof onPress === 'function' && actionType === 'root') {
      onPress(event);
    }
  };

  const element = hasAdornment ? (
    themedAdornment
  ) : (
    <CheckBoxLabels
      design={resolvedDesign}
      label={label}
      subLabel={subLabel}
      labelStyles={labelStyles}
      subLabelStyles={subLabelStyles}
    />
  );

  return (
    <View style={containerStyle}>
      <Pressable disabled={disabled} onPress={onElementPress} style={isIOS ? iosPressableStyle : undefined} testID={testID}>
        {element}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  adornmentContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  iosAdornmentContainer: {
    paddingHorizontal: 10,
  },
});
