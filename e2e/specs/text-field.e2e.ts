import { by, element, expect as detoxExpect } from 'detox';
import { forEachDesign, replaceText, screenshot, scrollTo, scrollToTop, tap, typeInto } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

const submit = async (id: string) => {
  await element(by.id(id)).tapReturnKey();
};

const dismissKeyboard = async () => {
  await scrollToTop();
  await tap('text-field-dismiss');
};

forEachDesign('text-field', 'TextField', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows the default state', async () => {
    await expectText('text-field-basic-value', '(empty)');
    await expectText('text-field-clear-value', 'Clear me');
    await screenshot(`text-field-${design}-default`);
  });

  it('shows the typed text of the outlined and filled fields', async () => {
    await typeInto('text-field-basic', 'Hello');
    await submit('text-field-basic');
    await expectText('text-field-basic-value', 'Hello');
    await expectText('text-field-basic-length', '5');
    await typeInto('text-field-filled', 'World');
    await submit('text-field-filled');
    await expectText('text-field-filled-value', 'World');
    await scrollTo('text-field-basic');
    await screenshot(`text-field-${design}-typed`);
  });

  it('shows the error state while the e-mail is invalid', async () => {
    await typeInto('text-field-email', 'jane');
    await expectText('text-field-email-error', 'true');
    await detoxExpect(element(by.id('text-field-email-helper'))).toHaveText('Enter a valid e-mail address');
    await screenshot(`text-field-${design}-error`);
    await typeInto('text-field-email', '@example.com');
    await submit('text-field-email');
    await expectText('text-field-email-error', 'false');
    await detoxExpect(element(by.id('text-field-email-helper'))).toHaveText('We never share your e-mail');
  });

  it('clears the text with the clear button', async () => {
    await scrollTo('text-field-clear');
    await scrollAndTap('text-field-clear-button');
    await expectText('text-field-clear-value', '(empty)');
    await typeInto('text-field-clear', 'Again');
    await expectText('text-field-clear-value', 'Again');
    await screenshot(`text-field-${design}-clear`);
    await scrollAndTap('text-field-clear-button');
    await expectText('text-field-clear-value', '(empty)');
  });

  it('types into the search field with a start adornment', async () => {
    await typeInto('text-field-search', 'react');
    await submit('text-field-search');
    await expectText('text-field-search-value', 'react');
  });

  it('hides the secure text and reveals it on demand', async () => {
    await typeInto('text-field-secure', 'secret');
    await submit('text-field-secure');
    await expectText('text-field-secure-length', '6');
    await expectText('text-field-secure-state', 'hidden');
    await scrollAndTap('text-field-secure-toggle');
    await expectText('text-field-secure-state', 'visible');
    await screenshot(`text-field-${design}-secure`);
  });

  it('keeps the disabled fields read only', async () => {
    await scrollTo('text-field-disabled');
    await detoxExpect(element(by.id('text-field-disabled'))).toHaveText('Cannot be edited');
    await screenshot(`text-field-${design}-disabled`);
  });

  it('counts the lines of the multiline field', async () => {
    await replaceText('text-field-multiline', 'one\ntwo\nthree');
    await expectText('text-field-multiline-lines', '3');
    await screenshot(`text-field-${design}-multiline`);
    await dismissKeyboard();
  });

  it('shows the text of the IconInput fields', async () => {
    await typeInto('text-field-icon', 'Jane');
    await submit('text-field-icon');
    await expectText('text-field-icon-value', 'Jane');
    await replaceText('text-field-icon-small', 'tiny');
    await expectText('text-field-icon-small-value', 'tiny');
    await replaceText('text-field-icon-large', 'big');
    await expectText('text-field-icon-large-value', 'big');
    await screenshot(`text-field-${design}-icon-input`);
    await dismissKeyboard();
  });

  it('collects the digits of the OTP input', async () => {
    const digits = ['1', '2', '3', '4'];
    for (const [index, digit] of digits.entries()) {
      await replaceText(`text-field-otp-${index}`, digit);
    }
    await expectText('text-field-otp-value', '1234');
    await replaceText('text-field-otp-error-0', '9');
    await expectText('text-field-otp-error-value', '9');
    await screenshot(`text-field-${design}-otp`);
    await dismissKeyboard();
  });

  it('resets the values', async () => {
    await scrollToTop();
    await tap('text-field-reset');
    await expectText('text-field-basic-value', '(empty)');
    await expectText('text-field-clear-value', 'Clear me');
    await expectText('text-field-otp-value', '(empty)');
  });
});
