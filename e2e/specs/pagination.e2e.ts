import { expectNotExists, expectText, forEachDesign, scrollAndTap, screenshot } from '../helpers';

forEachDesign('pagination', 'Pagination', design => {
  it('changes the page from the items and the dots collapse the hidden pages', async () => {
    await expectText('pagination-basic-page', '1');
    await expectNotExists('pagination-basic-item-6');
    await scrollAndTap('pagination-basic-item-3');
    await expectText('pagination-basic-page', '3');
    await expectText('pagination-basic-changes', '1');
    await screenshot(`pagination-${design}-basic-page-3`);
  });

  it('drives the active page with Previous / Next', async () => {
    await scrollAndTap('pagination-basic-next');
    await scrollAndTap('pagination-basic-next');
    await expectText('pagination-basic-page', '5');
    await scrollAndTap('pagination-basic-item-6');
    await expectText('pagination-basic-page', '6');
    await screenshot(`pagination-${design}-basic-page-6`);
    await scrollAndTap('pagination-basic-item-10');
    await expectText('pagination-basic-page', '10');
    await scrollAndTap('pagination-basic-prev');
    await expectText('pagination-basic-page', '9');
    await screenshot(`pagination-${design}-basic-page-9`);
    await scrollAndTap('pagination-basic-item-1');
    await expectText('pagination-basic-page', '1');
  });

  it('selects pages of the short pagination', async () => {
    await expectText('pagination-short-page', '3');
    await scrollAndTap('pagination-short-item-5');
    await expectText('pagination-short-page', '5');
    await scrollAndTap('pagination-short-item-1');
    await expectText('pagination-short-page', '1');
    await screenshot(`pagination-${design}-short`);
  });

  it('selects pages of the outlined, rounded and primary paginations', async () => {
    await scrollAndTap('pagination-outlined-item-2');
    await expectText('pagination-outlined-page', '2');
    await scrollAndTap('pagination-rounded-item-4');
    await expectText('pagination-rounded-page', '4');
    await scrollAndTap('pagination-primary-item-3');
    await expectText('pagination-primary-page', '3');
    await screenshot(`pagination-${design}-variants`);
  });

  it('navigates the long pagination', async () => {
    await expectText('pagination-long-page', '10');
    await scrollAndTap('pagination-long-item-11');
    await expectText('pagination-long-page', '11');
    await scrollAndTap('pagination-long-item-20');
    await expectText('pagination-long-page', '20');
    await screenshot(`pagination-${design}-long-end`);
  });

  it('ignores presses when disabled', async () => {
    await scrollAndTap('pagination-disabled-item-4');
    await expectText('pagination-disabled-page', '1');
    await screenshot(`pagination-${design}-disabled`);
  });
});
