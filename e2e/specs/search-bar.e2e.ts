import { by, element, waitFor as detoxWaitFor } from 'detox';
import {
  expectExists,
  expectNotExists,
  expectText,
  forEachDesign,
  replaceText,
  scrollAndTap,
  scrollTo,
  screenshot,
  typeInto,
  withoutSynchronization,
} from '../helpers';

// Polls the text of an element, used while the synchronization is disabled
const eventuallyHasText = (id: string, text: string) =>
  detoxWaitFor(element(by.id(id)))
    .toHaveText(text)
    .withTimeout(10000);

forEachDesign('search-bar', 'SearchBar', design => {
  it('types, submits and clears the controlled search bar', async () => {
    await expectText('search-bar-basic-text', '(empty)');
    await expectNotExists('search-bar-basic-clear-button');
    await typeInto('search-bar-basic-input', 'jazz');
    await expectText('search-bar-basic-text', 'jazz');
    await screenshot(`search-bar-${design}-typed`);
    await element(by.id('search-bar-basic-input')).tapReturnKey();
    await expectText('search-bar-basic-submitted', 'jazz');
    await scrollAndTap('search-bar-basic-clear-button');
    await expectText('search-bar-basic-text', '(empty)');
    await expectText('search-bar-basic-clears', '1');
    await screenshot(`search-bar-${design}-cleared`);
  });

  it('cancels the search with the cancel button', async () => {
    await scrollAndTap('search-bar-cancel-input');
    await replaceText('search-bar-cancel-input', 'rock');
    await expectText('search-bar-cancel-text', 'rock');
    await screenshot(`search-bar-${design}-cancel-focused`);
    await scrollAndTap('search-bar-cancel-cancel-button');
    await expectText('search-bar-cancel-text', '(empty)');
    await expectText('search-bar-cancel-cancels', '1');
  });

  it('clears the search bar that has a cancel button', async () => {
    await replaceText('search-bar-cancel-input', 'pop');
    await expectText('search-bar-cancel-text', 'pop');
    await scrollAndTap('search-bar-cancel-clear-button');
    await expectText('search-bar-cancel-text', '(empty)');
    await expectText('search-bar-cancel-clears', '1');
  });

  it('reads the text of the uncontrolled search bar', async () => {
    await expectText('search-bar-uncontrolled-text', 'hello');
    await replaceText('search-bar-uncontrolled-input', 'hello world');
    await expectText('search-bar-uncontrolled-text', 'hello world');
    await screenshot(`search-bar-${design}-uncontrolled`);
  });

  it('shows the loading spinner', async () => {
    await scrollAndTap('search-bar-loading-toggle');
    await withoutSynchronization(async () => {
      await eventuallyHasText('search-bar-loading-value', 'on');
      await scrollTo('search-bar-loading-value');
      await expectExists('search-bar-loading-loading');
      await screenshot(`search-bar-${design}-loading`);
      await element(by.id('search-bar-loading-toggle')).tap();
      await eventuallyHasText('search-bar-loading-value', 'off');
    });
    await expectNotExists('search-bar-loading-loading');
  });

  it('shows the disabled search bar without a clear button', async () => {
    await scrollTo('search-bar-disabled');
    await expectNotExists('search-bar-disabled-clear-button');
    await screenshot(`search-bar-${design}-disabled`);
  });
});
