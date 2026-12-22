import { describe, it, expect, afterEach, vi } from 'vitest';
import { render } from '@stencil/vitest';
import type { TelekomNavItem } from './telekom-nav-flyout';
import './telekom-nav-flyout';

const keyboardEvent = (key: string) =>
  new KeyboardEvent('keydown', {
    bubbles: true,
    cancelable: true,
    key,
  });

// The html starts with the trigger <a>, so page.root of render() is the <a>. The
// Jest page.root was the first registered component, so the tests query the flyout.
describe('scale-telekom-nav-flyout', () => {
  // let pending requestAnimationFrame callbacks of show()/hide() finish
  afterEach(async () => {
    await new Promise((resolve) => setTimeout(resolve, 20));
  });

  it('opens a collapsed hover flyout on Enter', async () => {
    const page = await render<any>(`
        <a id="trigger" href="#target">Topic One</a>
        <scale-telekom-nav-flyout hover>
          <scale-telekom-mega-menu></scale-telekom-mega-menu>
        </scale-telekom-nav-flyout>
      `);
    const trigger = document.querySelector('#trigger') as HTMLAnchorElement;
    const flyout = document.querySelector(
      'scale-telekom-nav-flyout'
    ) as HTMLScaleTelekomNavFlyoutElement;

    const keydown = keyboardEvent('Enter');
    trigger.dispatchEvent(keydown);
    await page.waitForChanges();

    expect(keydown.defaultPrevented).toBe(true);
    expect(flyout.expanded).toBe(true);

    const click = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      detail: 0,
    });
    trigger.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(false);
  });

  it('does not block keyboard activation when a hover flyout is already expanded', async () => {
    const page = await render<any>(`
        <a id="trigger" href="#target">Topic One</a>
        <scale-telekom-nav-flyout hover expanded>
          <scale-telekom-mega-menu></scale-telekom-mega-menu>
        </scale-telekom-nav-flyout>
      `);
    const trigger = document.querySelector('#trigger') as HTMLAnchorElement;

    const keydown = keyboardEvent('Enter');
    trigger.dispatchEvent(keydown);
    await page.waitForChanges();

    expect(keydown.defaultPrevented).toBe(false);
  });

  it('does not block a second Enter activation after the flyout was opened by Enter', async () => {
    const page = await render<any>(`
        <a id="trigger" href="#target">Topic One</a>
        <scale-telekom-nav-flyout hover>
          <scale-telekom-mega-menu></scale-telekom-mega-menu>
        </scale-telekom-nav-flyout>
      `);
    const trigger = document.querySelector('#trigger') as HTMLAnchorElement;
    const flyout = document.querySelector(
      'scale-telekom-nav-flyout'
    ) as HTMLScaleTelekomNavFlyoutElement;

    const firstKeydown = keyboardEvent('Enter');
    trigger.dispatchEvent(firstKeydown);
    await page.waitForChanges();

    expect(firstKeydown.defaultPrevented).toBe(true);
    expect(flyout.expanded).toBe(true);

    const secondKeydown = keyboardEvent('Enter');
    trigger.dispatchEvent(secondKeydown);
    await page.waitForChanges();

    expect(secondKeydown.defaultPrevented).toBe(false);

    const secondClick = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      detail: 0,
    });
    trigger.dispatchEvent(secondClick);

    expect(secondClick.defaultPrevented).toBe(false);
  });

  it('runs show only once when opening via Enter in hover mode', async () => {
    const page = await render<any>(`
        <a id="trigger" href="#target">Topic One</a>
        <scale-telekom-nav-flyout hover>
          <scale-telekom-mega-menu></scale-telekom-mega-menu>
        </scale-telekom-nav-flyout>
      `);
    const trigger = document.querySelector('#trigger') as HTMLAnchorElement;
    const flyout = document.querySelector(
      'scale-telekom-nav-flyout'
    ) as unknown as TelekomNavItem;
    const showSpy = vi.spyOn(flyout, 'show');

    const keydown = keyboardEvent('Enter');
    trigger.dispatchEvent(keydown);
    await page.waitForChanges();

    expect(showSpy).toHaveBeenCalledTimes(1);
  });
});
