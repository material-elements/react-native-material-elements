import React from 'react';
import { StyleProp, Text, TextProps, TextStyle, View } from 'react-native';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getContainerStyles, getErrorStyles, getHelperStyles, getLabelStyles, styles } from './FormField.styles';
import { FormFieldProps, FormFieldRenderProps } from './FormField.types';

const isTextNode = (node: React.ReactNode): node is string | number => typeof node === 'string' || typeof node === 'number';

const getAccessibilityLabel = (label: React.ReactNode, required: boolean) => {
  if (!isTextNode(label)) {
    return undefined;
  }
  return required ? `${label}, required` : String(label);
};

const getErrorText = (error: FormFieldProps['error']) => (typeof error === 'string' && error.length > 0 ? error : undefined);

interface FormFieldLabelProps {
  testID: string;
  nativeID: string;
  label: React.ReactNode;
  required: boolean;
  horizontal: boolean;
  textStyle: TextStyle;
  requiredStyle: TextStyle;
  customStyle?: StyleProp<TextStyle>;
}

const FormFieldLabel = ({
  label,
  required,
  horizontal,
  textStyle,
  requiredStyle,
  customStyle,
  ...props
}: FormFieldLabelProps) => (
  <View {...props} style={[styles.labelRow, horizontal && styles.horizontalLabel]}>
    {isTextNode(label) ? <Text style={[textStyle, customStyle]}>{label}</Text> : label}
    {required && (
      <Text
        testID={`${props.testID}-required`}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.required, requiredStyle]}>
        *
      </Text>
    )}
  </View>
);

interface FormFieldMessageProps extends Pick<TextProps, 'accessibilityRole' | 'accessibilityLiveRegion'> {
  testID: string;
  nativeID: string;
  textStyle: TextStyle;
  children: React.ReactNode;
  customStyle?: StyleProp<TextStyle>;
}

const FormFieldMessage = ({ children, textStyle, customStyle, ...props }: FormFieldMessageProps) =>
  isTextNode(children) ? (
    <Text {...props} style={[textStyle, customStyle]}>
      {children}
    </Text>
  ) : (
    <View {...props}>{children}</View>
  );

type MessagesProps = Pick<FormFieldProps, 'helperText' | 'helperTextStyles' | 'errorStyles'> & {
  testID: string;
  fieldId: string;
  errorText?: string;
  textStyles: { helper: TextStyle; error: TextStyle };
};

const FormFieldMessages = ({
  testID,
  fieldId,
  errorText,
  helperText,
  helperTextStyles,
  errorStyles,
  textStyles,
}: MessagesProps) => {
  if (errorText) {
    return (
      <FormFieldMessage
        testID={`${testID}-error`}
        nativeID={`${fieldId}-error`}
        textStyle={textStyles.error}
        customStyle={errorStyles}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite">
        {errorText}
      </FormFieldMessage>
    );
  }
  if (!helperText) {
    return null;
  }
  return (
    <FormFieldMessage
      testID={`${testID}-helper`}
      nativeID={`${fieldId}-helper`}
      textStyle={textStyles.helper}
      customStyle={helperTextStyles}>
      {helperText}
    </FormFieldMessage>
  );
};

export const FormField = React.forwardRef<View, FormFieldProps>(
  (
    {
      label,
      required = false,
      helperText,
      error,
      disabled = false,
      orientation = 'vertical',
      children,
      id,
      style,
      sx,
      labelStyles,
      helperTextStyles,
      errorStyles,
      design,
      testID = 'form-field',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const generatedId = React.useId();
    const fieldId = id ?? generatedId;
    const styleArgs = { colors, iosColors, isIOS };
    const horizontal = orientation === 'horizontal';
    const errorText = getErrorText(error);
    const renderProps: FormFieldRenderProps = {
      id: fieldId,
      hasError: !!error,
      disabled,
      accessibilityLabel: getAccessibilityLabel(label, required),
    };

    useAnnounceForAccessibility(errorText, !disabled);

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        style={[getContainerStyles({ orientation, disabled, isIOS }), style, sx && generateElementStyles(sx)]}>
        {!!label && (
          <FormFieldLabel
            testID={`${testID}-label`}
            nativeID={`${fieldId}-label`}
            label={label}
            required={required}
            horizontal={horizontal}
            textStyle={getLabelStyles(styleArgs)}
            requiredStyle={getErrorStyles(styleArgs)}
            customStyle={labelStyles}
          />
        )}
        <View testID={`${testID}-body`} style={[styles.body, horizontal && styles.horizontalBody]}>
          <View testID={`${testID}-content`} pointerEvents={disabled ? 'none' : 'auto'}>
            {typeof children === 'function' ? children(renderProps) : children}
          </View>
          <FormFieldMessages
            testID={testID}
            fieldId={fieldId}
            errorText={errorText}
            helperText={helperText}
            helperTextStyles={helperTextStyles}
            errorStyles={errorStyles}
            textStyles={{ helper: getHelperStyles(styleArgs), error: getErrorStyles(styleArgs) }}
          />
        </View>
      </View>
    );
  },
);

FormField.displayName = 'FormField';
