/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('scale-modal', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-modal>Notification</scale-modal>');
    const element = page.locator('scale-modal');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('runs the open logic when it is opened on first render', async ({
    page,
  }) => {
    // Count `scale-open` from the start, the open logic runs on first load
    await page.addInitScript(() => {
      window.addEventListener('scale-open', () => {
        (window as any).scaleOpenCount =
          ((window as any).scaleOpenCount || 0) + 1;
      });
    });
    await page.setContent(
      '<scale-modal heading="Hello" opened allow-injecting-style-to-body>Content</scale-modal>'
    );
    await page.waitForChanges();
    // `scale-open` is emitted after the open animation, right after focus
    // has moved into the modal
    await page.waitForFunction(
      () => document.querySelector('scale-modal').shadowRoot.activeElement,
      undefined,
      { timeout: 5000 }
    );
    expect(await page.evaluate(() => (window as any).scaleOpenCount)).toBe(1);
    expect(
      await page.evaluate(() =>
        document.body.style.getPropertyValue('overflow')
      )
    ).toBe('hidden');
    // the first (and only) focusable control receives focus
    expect(
      await page.evaluate(() =>
        document
          .querySelector('scale-modal')
          .shadowRoot.activeElement?.getAttribute('part')
      )
    ).toBe('close-button');

    // the Escape key handler is registered, so the modal can be closed
    await page.keyboard.press('Escape');
    await page.waitForChanges();
    await expect
      .poll(() =>
        page.evaluate(
          () => (document.querySelector('scale-modal') as any).opened
        )
      )
      .toBe(false);
  });

  test('restores the body overflow when an opened modal is removed', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-modal heading="Hello" opened allow-injecting-style-to-body>Content</scale-modal>'
    );
    await page.waitForChanges();
    expect(
      await page.evaluate(() =>
        document.body.style.getPropertyValue('overflow')
      )
    ).toBe('hidden');
    // e.g. a framework removes it with `v-if` or on a route change
    await page.evaluate(() => document.querySelector('scale-modal').remove());
    expect(
      await page.evaluate(() =>
        document.body.style.getPropertyValue('overflow')
      )
    ).toBe('');
  });
  for (const opener of ['button', 'scale-button']) {
    test(`moves focus back to the ${opener} that opened it`, async ({
      page,
    }) => {
      await page.setContent(`
        <${opener} id="opener">Open</${opener}>
        <scale-modal heading="Hello">
          <p>Content</p>
        </scale-modal>
      `);
      await page.waitForChanges();
      await page.evaluate(() => {
        document.querySelector('#opener').addEventListener('click', () => {
          (document.querySelector('scale-modal') as any).opened = true;
        });
      });
      const open = await page.spyOnEvent('scale-open');
      const close = await page.spyOnEvent('scale-close');
      const openerButton = page.getByRole('button', { name: 'Open' });

      await openerButton.focus();
      await page.keyboard.press('Enter');
      await open.next();
      // focus is in the modal
      await expect(page.getByRole('button', { name: 'Close' })).toBeFocused();

      await page.keyboard.press('Escape');
      await close.next();
      await expect(openerButton).toBeFocused();
    });
  }

  test('does not take focus away when it was moved out of the modal', async ({
    page,
  }) => {
    await page.setContent(`
      <button id="opener">Open</button>
      <input id="other" aria-label="Other" />
      <scale-modal heading="Hello">
        <p>Content</p>
      </scale-modal>
    `);
    await page.waitForChanges();
    const open = await page.spyOnEvent('scale-open');
    const close = await page.spyOnEvent('scale-close');
    await page.locator('#opener').focus();
    await page
      .locator('scale-modal')
      .evaluate((el: HTMLScaleModalElement) => (el.opened = true));
    await open.next();
    await page.evaluate(() => {
      (document.querySelector('#other') as HTMLElement).focus();
      (document.querySelector('scale-modal') as any).opened = false;
    });
    await close.next();
    await expect(page.locator('#other')).toBeFocused();
  });

  test('does not close again when it is opened during the fade-out', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-modal heading="Hello">
        <p>Content</p>
      </scale-modal>
    `);
    await page.waitForChanges();
    const open = await page.spyOnEvent('scale-open');
    const close = await page.spyOnEvent('scale-close');
    const modal = page.locator('scale-modal');
    await modal.evaluate((el: HTMLScaleModalElement) => (el.opened = true));
    await open.next();
    await modal.evaluate((el: HTMLScaleModalElement) => {
      el.opened = false;
      el.opened = true;
    });
    await open.next();
    expect(close).toHaveReceivedEventTimes(0);
    await expect(modal.locator('[part~="open"]')).toHaveCount(1);
  });

  test('moves focus back when the focused element is slotted through a wrapper', async ({
    page,
  }) => {
    await page.setContent(`
      <button id="opener">Open</button>
      <div id="host"></div>
    `);
    await page.waitForChanges();
    await page.evaluate(() => {
      customElements.define(
        'x-wrap',
        class extends HTMLElement {
          constructor() {
            super();
            this.attachShadow({ mode: 'open' }).innerHTML =
              '<scale-modal heading="Hello"><slot></slot></scale-modal>';
          }
        }
      );
      const wrap = document.createElement('x-wrap');
      wrap.innerHTML = '<button id="inner">Inside</button>';
      document.getElementById('host').append(wrap);
    });
    await page.waitForChanges();
    const open = await page.spyOnEvent('scale-open');
    const close = await page.spyOnEvent('scale-close');
    await page.locator('#opener').focus();
    await page.evaluate(() => {
      const modal = document
        .querySelector('x-wrap')
        .shadowRoot.querySelector('scale-modal') as HTMLScaleModalElement;
      modal.opened = true;
    });
    await open.next();
    await page.locator('#inner').focus();
    await page.evaluate(() => {
      const modal = document
        .querySelector('x-wrap')
        .shadowRoot.querySelector('scale-modal') as HTMLScaleModalElement;
      modal.opened = false;
    });
    await close.next();
    await expect(page.locator('#opener')).toBeFocused();
  });
});
