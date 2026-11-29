import { by, element, expect as detoxExpect, waitFor } from 'detox';
import { scrollTo, scrollToTop, tap } from './helpers';

const VISIBLE_PERCENT = 60;

/**
 * Same helpers as in `helpers.ts`, but the element may be above or below the current scroll position.
 * `helpers.scrollTo` only scrolls down, so interactions that jump between a demo and a Readout placed above it
 * would fail. Here the screen is scrolled back to the top first when the element is not visible yet.
 */
const reveal = async (id: string) => {
  try {
    await detoxExpect(element(by.id(id))).toBeVisible(VISIBLE_PERCENT);
    return;
  } catch {
    await scrollToTop();
  }
  await scrollTo(id);
};

export const scrollAndTap = async (id: string) => {
  await reveal(id);
  await tap(id);
};

export const expectText = async (id: string, text: string) => {
  await reveal(id);
  await detoxExpect(element(by.id(id))).toHaveText(text);
};

export const expectVisible = async (id: string) => {
  await reveal(id);
  await detoxExpect(element(by.id(id))).toBeVisible();
};

/** For values that settle a moment after the interaction (image load, layout events). */
export const expectTextEventually = async (id: string, text: string, timeout = 5000) => {
  await reveal(id);
  // Detox `waitFor` is not the testing-library one, the chain is awaited
  // eslint-disable-next-line testing-library/await-async-utils
  await waitFor(element(by.id(id)))
    .toHaveText(text)
    .withTimeout(timeout);
};
