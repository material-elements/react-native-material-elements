import React from 'react';
import { FormField, Switch, TextField } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

const FormFieldScreen = () => {
  const [email, setEmail] = React.useState('');
  const [notifications, setNotifications] = React.useState(true);
  const emailError = email.length > 0 && !EMAIL_PATTERN.test(email) ? 'Enter a valid e-mail address' : undefined;

  return (
    <GalleryScreen id="form-field" title="FormField">
      <Section
        title="Validation"
        description="required marker, helper text and an error message that is announced to screen readers">
        <FormField testID="form-field-email" label="Email" required helperText="We never share your e-mail" error={emailError}>
          {({ id, hasError, disabled, accessibilityLabel }) => (
            <TextField
              testID="form-field-email-input"
              clearButtonMode="never"
              nativeID={id}
              accessibilityLabel={accessibilityLabel}
              error={hasError}
              editable={!disabled}
              placeholder="you@example.com"
              value={email}
              onChangeText={setEmail}
            />
          )}
        </FormField>
        <Readout label="Has error" value={!!emailError} testID="form-field-email-has-error" />
      </Section>

      <Section title="Horizontal" description="orientation horizontal, the label is placed before the input">
        <FormField testID="form-field-horizontal" label="Notifications" orientation="horizontal" helperText="Push and e-mail">
          <Switch testID="form-field-switch" isActive={notifications} onToggle={() => setNotifications(value => !value)} />
        </FormField>
        <Readout label="Notifications" value={notifications} testID="form-field-notifications" />
      </Section>

      <Section title="Disabled">
        <FormField testID="form-field-disabled" label="Username" disabled helperText="You cannot change it">
          {({ disabled }) => <TextField clearButtonMode="never" editable={!disabled} defaultValue="dee" />}
        </FormField>
      </Section>

      <Section title="Error flag" description="error true marks the field as invalid and keeps the helper text">
        <FormField testID="form-field-flag" label="Date of birth" error helperText="Pick a date in the past">
          {({ hasError }) => <TextField clearButtonMode="never" error={hasError} placeholder="DD/MM/YYYY" />}
        </FormField>
      </Section>
    </GalleryScreen>
  );
};

export default FormFieldScreen;
