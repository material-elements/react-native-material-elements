import { by, element } from 'detox';
import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('rating', 'Rating', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows the default ratings', async () => {
    await expectText('rating-basic-value', '3');
    await expectText('rating-half-value', '2.5');
    await expectText('rating-clear-value', '2');
    await screenshot(`rating-${design}-default`);
  });

  it('rates with the stars', async () => {
    await scrollAndTap('rating-basic-star-5');
    await expectText('rating-basic-value', '5');
    await screenshot(`rating-${design}-five-stars`);
    await scrollAndTap('rating-basic-star-1');
    await expectText('rating-basic-value', '1');
    await expectText('rating-basic-changes', '2');
  });

  it('selects half stars with the left half of a star', async () => {
    await scrollTo('rating-half-star-4');
    await element(by.id('rating-half-star-4')).tap({ x: 3, y: 3 });
    await expectText('rating-half-value', '3.5');
    await screenshot(`rating-${design}-half`);
    await scrollAndTap('rating-half-star-4');
    await expectText('rating-half-value', '4');
  });

  it('clears the rating when the current one is pressed again', async () => {
    await scrollAndTap('rating-clear-star-2');
    await expectText('rating-clear-value', '0');
    await screenshot(`rating-${design}-cleared`);
    await scrollAndTap('rating-clear-star-3');
    await expectText('rating-clear-value', '3');
  });

  it('rates the sizes, the long and the custom ratings', async () => {
    await scrollAndTap('rating-size-small-star-5');
    await expectText('rating-size-small-value', '5');
    await scrollAndTap('rating-size-large-star-2');
    await expectText('rating-size-large-value', '2');
    await scrollAndTap('rating-ten-star-10');
    await expectText('rating-ten-value', '10');
    await scrollAndTap('rating-hearts-star-5');
    await expectText('rating-hearts-value', '5');
    await scrollAndTap('rating-colored-star-1');
    await expectText('rating-colored-value', '1');
    await screenshot(`rating-${design}-variants`);
  });

  it('ignores the read only and the disabled ratings', async () => {
    await scrollAndTap('rating-readonly-star-1');
    await scrollAndTap('rating-disabled-star-5');
    await expectText('rating-readonly-changes', '0');
    await expectText('rating-disabled-changes', '0');
    await screenshot(`rating-${design}-disabled`);
  });

  it('resets the ratings', async () => {
    await scrollAndTap('rating-reset');
    await expectText('rating-basic-value', '3');
    await expectText('rating-basic-changes', '0');
    await expectText('rating-half-value', '2.5');
  });
});
