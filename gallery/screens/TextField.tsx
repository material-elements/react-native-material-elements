import React from 'react';
import { Keyboard, Pressable, StyleSheet, Text, View } from 'react-native';
import { Button, FormHelperText, IconInput, OTPInput, TextField } from '../../src/packages/react-native-material-elements';
import { useGallery, useGalleryColors } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const OTP_LENGTH = 4;

const shown = (text: string) => (text.length ? text : '(empty)');

/** The iOS design draws its own clear button while editing, only the clear demo should have one. */
const Field = (props: React.ComponentPropsWithoutRef<typeof TextField>) => <TextField clearButtonMode="never" {...props} />;

const Adornment = ({ children }: { children: string }) => {
  const colors = useGalleryColors();

  return <Text style={[styles.adornment, { color: colors.secondaryText }]}>{children}</Text>;
};

const TextFieldScreen = () => {
  const { design } = useGallery();
  const colors = useGalleryColors();
  const [basic, setBasic] = React.useState('');
  const [filled, setFilled] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [clearable, setClearable] = React.useState('Clear me');
  const [secure, setSecure] = React.useState('');
  const [secureHidden, setSecureHidden] = React.useState(true);
  const [multiline, setMultiline] = React.useState('');
  const [search, setSearch] = React.useState('');
  const [icon, setIcon] = React.useState('');
  const [iconSmall, setIconSmall] = React.useState('');
  const [iconLarge, setIconLarge] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [otpError, setOtpError] = React.useState('');
  const [focusEvents, setFocusEvents] = React.useState(0);

  const emailInvalid = email.length > 0 && !EMAIL_PATTERN.test(email);
  const isIOS = design === 'ios';

  const clearButton =
    !isIOS && clearable.length > 0 ? (
      <Pressable testID="text-field-clear-button" hitSlop={12} onPress={() => setClearable('')}>
        <Text style={[styles.clearGlyph, { color: colors.secondaryText }]}>✕</Text>
      </Pressable>
    ) : undefined;

  const secureToggle = (
    <Pressable testID="text-field-secure-toggle" hitSlop={12} onPress={() => setSecureHidden(hidden => !hidden)}>
      <Text style={[styles.toggleText, { color: colors.chipSelected }]}>{secureHidden ? 'Show' : 'Hide'}</Text>
    </Pressable>
  );

  const reset = () => {
    setBasic('');
    setFilled('');
    setEmail('');
    setClearable('Clear me');
    setSecure('');
    setSecureHidden(true);
    setMultiline('');
    setSearch('');
    setIcon('');
    setIconSmall('');
    setIconLarge('');
    setOtp('');
    setOtpError('');
    setFocusEvents(0);
    Keyboard.dismiss();
  };

  return (
    <GalleryScreen id="text-field" title="TextField">
      <Section title="Controls">
        <View style={styles.buttons}>
          <Button testID="text-field-dismiss" label="Dismiss keyboard" variation="outlined" onPress={() => Keyboard.dismiss()} />
          <Button testID="text-field-reset" label="Reset" variation="outlined" onPress={reset} />
        </View>
      </Section>

      <Section title="Outlined and filled" description="The placeholder floats as the label in the Material design.">
        <Field
          testID="text-field-basic"
          placeholder="Outlined"
          value={basic}
          onChangeText={setBasic}
          onFocus={() => setFocusEvents(count => count + 1)}
        />
        <Readout label="Text" value={shown(basic)} testID="text-field-basic-value" />
        <Readout label="Length" value={basic.length} testID="text-field-basic-length" />
        <Readout label="Focus events" value={focusEvents} testID="text-field-focus-count" />
        <Field testID="text-field-filled" variant="filled" placeholder="Filled" value={filled} onChangeText={setFilled} />
        <Readout label="Filled text" value={shown(filled)} testID="text-field-filled-value" />
      </Section>

      <Section title="Error state" description="Valid when the text looks like an e-mail address.">
        <Field
          testID="text-field-email"
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          value={email}
          error={emailInvalid}
          onChangeText={setEmail}
        />
        <FormHelperText testID="text-field-email-helper" error={emailInvalid}>
          {emailInvalid ? 'Enter a valid e-mail address' : 'We never share your e-mail'}
        </FormHelperText>
        <Readout label="Error" value={emailInvalid} testID="text-field-email-error" />
        <Field testID="text-field-error-always" variant="filled" placeholder="Always in error" error defaultValue="Wrong value" />
      </Section>

      <Section title="Clear button" description="Material: custom end adornment. iOS: the built-in clear button.">
        <Field
          testID="text-field-clear"
          placeholder="Clearable"
          value={clearable}
          onChangeText={setClearable}
          clearButtonMode="always"
          endAdornment={clearButton}
        />
        <Readout label="Text" value={shown(clearable)} testID="text-field-clear-value" />
      </Section>

      <Section title="Adornments and loading">
        <Field
          testID="text-field-search"
          variant="filled"
          placeholder="Search"
          value={search}
          onChangeText={setSearch}
          startAdornment={<Adornment>🔍</Adornment>}
        />
        <Readout label="Search" value={shown(search)} testID="text-field-search-value" />
        <Field testID="text-field-loading" placeholder="Loading" loading defaultValue="Saving" />
      </Section>

      <Section title="Secure entry">
        <Field
          testID="text-field-secure"
          placeholder="Password"
          secureTextEntry={secureHidden}
          autoCapitalize="none"
          autoCorrect={false}
          textContentType="oneTimeCode"
          value={secure}
          onChangeText={setSecure}
          endAdornment={secureToggle}
        />
        <Readout label="Length" value={secure.length} testID="text-field-secure-length" />
        <Readout label="Entry" value={secureHidden ? 'hidden' : 'visible'} testID="text-field-secure-state" />
      </Section>

      <Section title="Disabled and read only">
        <Field testID="text-field-disabled" placeholder="Disabled" editable={false} defaultValue="Cannot be edited" />
        <Field
          testID="text-field-disabled-filled"
          variant="filled"
          placeholder="Disabled filled"
          editable={false}
          defaultValue="Cannot be edited"
        />
      </Section>

      <Section title="Multiline">
        <Field
          testID="text-field-multiline"
          placeholder="Notes"
          multiline
          numberOfLines={4}
          height={120}
          textAlignVertical="top"
          value={multiline}
          onChangeText={setMultiline}
        />
        <Readout label="Lines" value={multiline.length ? multiline.split('\n').length : 0} testID="text-field-multiline-lines" />
      </Section>

      <Section title="IconInput" description="Compact input with a label above and adornments.">
        <IconInput
          testID="text-field-icon"
          label="Name"
          placeholder="Jane Doe"
          value={icon}
          onChangeText={setIcon}
          startAdornment={<Adornment>👤</Adornment>}
        />
        <Readout label="Name" value={shown(icon)} testID="text-field-icon-value" />
        <IconInput
          testID="text-field-icon-small"
          label="Small"
          inputHeight="small"
          placeholder="Small input"
          value={iconSmall}
          onChangeText={setIconSmall}
        />
        <IconInput
          testID="text-field-icon-large"
          label="Large"
          inputHeight="large"
          placeholder="Large input"
          value={iconLarge}
          onChangeText={setIconLarge}
          endAdornment={<Adornment>✎</Adornment>}
        />
        <Readout label="Small" value={shown(iconSmall)} testID="text-field-icon-small-value" />
        <Readout label="Large" value={shown(iconLarge)} testID="text-field-icon-large-value" />
      </Section>

      <Section title="OTPInput" description="One box per digit, the focus moves to the next box.">
        <OTPInput testID="text-field-otp" length={OTP_LENGTH} onChange={setOtp} />
        <Readout label="Code" value={shown(otp)} testID="text-field-otp-value" />
        <OTPInput testID="text-field-otp-underlined" length={OTP_LENGTH} variation="underlined" defaultValue="12" />
        <OTPInput testID="text-field-otp-square" length={OTP_LENGTH} square defaultValue="1234" />
        <OTPInput testID="text-field-otp-error" length={OTP_LENGTH} error onChange={setOtpError} />
        <Readout label="Error code" value={shown(otpError)} testID="text-field-otp-error-value" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  buttons: { gap: 8 },
  adornment: { fontSize: 16 },
  clearGlyph: { fontSize: 16, paddingHorizontal: 4 },
  toggleText: { fontSize: 14, fontWeight: '600' },
});

export default TextFieldScreen;
