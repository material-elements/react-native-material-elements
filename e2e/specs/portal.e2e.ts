import { by, element } from 'detox';
import { expectExists, expectNotExists, expectText, forEachDesign, scrollTo, scrollToTop, screenshot, tap } from '../helpers';

// The readouts are at the top of the screen and the demos below it: always start from the top.
const press = async (id: string) => {
  await scrollToTop();
  await scrollTo(id);
  await tap(id);
};
const expectReadout = async (id: string, text: string) => {
  await scrollToTop();
  await expectText(id, text);
};

forEachDesign('portal', 'Portal', design => {
  it('opens the centered portal and closes it with its button', async () => {
    await press('portal-open-center');
    await expectExists('portal-center-content');
    await screenshot(`portal-${design}-center`);
    await tap('portal-center-close');
    await expectNotExists('portal-center-content');
    await expectReadout('portal-last-action', 'center-close');
    await expectReadout('portal-open-state', 'none');
  });

  it.each(['top-left', 'top-right', 'bottom-left', 'bottom-right'])(
    'scales the %s portal in and closes it with a press outside of it',
    async name => {
      await press(`portal-open-${name}`);
      await expectExists(`portal-${name}-content`);
      await screenshot(`portal-${design}-${name}`);
      await element(by.id(`portal-${name}-backdrop`)).tap({ x: 5, y: 5 });
      await expectNotExists(`portal-${name}-content`);
      await expectReadout('portal-open-state', 'none');
    },
  );

  it('counts the presses outside of the content', async () => {
    await expectReadout('portal-closed', '4');
  });

  it('shows the fade and the bottom aligned portals', async () => {
    await press('portal-open-fade');
    await expectExists('portal-fade-content');
    await screenshot(`portal-${design}-fade`);
    await tap('portal-fade-close');
    await expectNotExists('portal-fade-content');
    await press('portal-open-bottom');
    await expectExists('portal-bottom-content');
    await screenshot(`portal-${design}-bottom`);
    await tap('portal-bottom-close');
    await expectNotExists('portal-bottom-content');
    await expectReadout('portal-last-action', 'bottom-close');
  });
});
