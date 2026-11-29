import { by, element, waitFor as detoxWaitFor } from 'detox';
import { expectNotVisible, forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

const expectVisibleSoon = async (id: string) => {
  await scrollTo(id);
  await detoxWaitFor(element(by.id(id)))
    .toBeVisible()
    .withTimeout(10000);
};

const expectHiddenSoon = async (id: string) => {
  await detoxWaitFor(element(by.id(id)))
    .not.toBeVisible()
    .withTimeout(10000);
};

forEachDesign('accordion', 'Accordion', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('starts collapsed', async () => {
    await expectText('accordion-basic-presses', '0');
    await expectText('accordion-basic-expanded', 'false');
    await expectNotVisible('accordion-basic-details');
    await screenshot(`accordion-${design}-default`);
  });

  it('expands and collapses the basic accordion', async () => {
    await scrollAndTap('accordion-basic-header');
    await expectVisibleSoon('accordion-basic-details');
    await expectText('accordion-basic-presses', '1');
    await expectText('accordion-basic-expanded', 'true');
    await screenshot(`accordion-${design}-expanded`);
    await scrollToTop();
    await scrollAndTap('accordion-basic-header');
    await expectHiddenSoon('accordion-basic-details');
    await expectText('accordion-basic-presses', '2');
  });

  it('expands the items of the list', async () => {
    await scrollAndTap('accordion-faq-header-0');
    await expectVisibleSoon('accordion-faq-details-0');
    await expectText('accordion-faq-last', 'What is this library?');
    await scrollAndTap('accordion-faq-header-2');
    await expectVisibleSoon('accordion-faq-details-2');
    await expectText('accordion-faq-last', 'Is it themeable?');
    await screenshot(`accordion-${design}-list`);
  });

  it('shows the accordion that is expanded by default', async () => {
    await expectVisibleSoon('accordion-default-details');
    await screenshot(`accordion-${design}-default-expanded`);
  });

  it('expands the accordion with icons', async () => {
    await scrollAndTap('accordion-icon-header');
    await expectVisibleSoon('accordion-icon-details');
    await screenshot(`accordion-${design}-icons`);
  });

  it('ignores the presses on the disabled accordion', async () => {
    await scrollAndTap('accordion-disabled-header');
    await expectText('accordion-disabled-presses', '0');
    await expectHiddenSoon('accordion-disabled-details');
    await screenshot(`accordion-${design}-disabled`);
  });

  it('resets the accordions', async () => {
    await scrollAndTap('accordion-reset');
    await expectText('accordion-basic-presses', '0');
    await expectText('accordion-basic-expanded', 'false');
    await expectText('accordion-faq-last', 'none');
  });
});
