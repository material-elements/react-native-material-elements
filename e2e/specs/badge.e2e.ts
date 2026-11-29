import { by, element, expect as detoxExpect } from 'detox';
import { expectNotVisible, forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const VARIATIONS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

/** Asserts the text rendered inside the badge (the badge content itself has no testID). */
const expectBadgeText = async (badgeId: string, text: string) => {
  await expectVisible(badgeId);
  await detoxExpect(element(by.text(text).withAncestor(by.id(badgeId)))).toBeVisible();
};

/** A badge that is hidden (count 0 or invisible) is scaled to nothing, it can't be scrolled to. The counter is at the top. */
const expectCounterBadgeHidden = async () => {
  await scrollToTop();
  await expectNotVisible('badge-count-badge');
};

forEachDesign('badge', 'Badge', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows the count and hides the badge at 0', async () => {
    await expectText('badge-count', '3');
    await expectBadgeText('badge-count-badge', '3');
    await scrollAndTap('badge-inc');
    await expectText('badge-count', '4');
    await expectBadgeText('badge-count-badge', '4');
    await screenshot(`badge-${design}-count`);

    await scrollAndTap('badge-set-100');
    await expectText('badge-count', '100');
    await expectBadgeText('badge-count-badge', '99+');
    await screenshot(`badge-${design}-max`);

    await scrollAndTap('badge-clear');
    await expectText('badge-count', '0');
    await scrollAndTap('badge-dec');
    await expectText('badge-count', '0');
    await expectCounterBadgeHidden();
    await screenshot(`badge-${design}-zero`);

    await scrollAndTap('badge-set-100');
    await scrollAndTap('badge-dec');
    await scrollAndTap('badge-dec');
    await expectText('badge-count', '98');
    await expectBadgeText('badge-count-badge', '98');
  });

  it('hides and shows the badge with invisible', async () => {
    await expectText('badge-invisible', 'false');
    await scrollAndTap('badge-toggle-invisible');
    await expectText('badge-invisible', 'true');
    await expectCounterBadgeHidden();
    await screenshot(`badge-${design}-invisible`);

    await scrollAndTap('badge-toggle-invisible');
    await expectText('badge-invisible', 'false');
    await expectVisible('badge-count-badge');
  });

  it('renders every variation, dot, position and content demo', async () => {
    for (const variation of VARIATIONS) {
      await expectVisible(`badge-variation-${variation}`);
    }
    await screenshot(`badge-${design}-variations`);

    for (const id of ['badge-dot', 'badge-dot-success', 'badge-dot-error']) {
      await expectVisible(id);
    }
    for (const anchor of ['top-right', 'top-left', 'bottom-right', 'bottom-left']) {
      await expectVisible(`badge-anchor-${anchor}`);
    }
    await screenshot(`badge-${design}-dots-and-positions`);

    await expectBadgeText('badge-text', 'New');
    await expectBadgeText('badge-max', '9+');
    await expectBadgeText('badge-large', '999+');
    await expectBadgeText('badge-circular', '6');
    await expectBadgeText('badge-custom-text', '7');
    await screenshot(`badge-${design}-content`);
  });
});
