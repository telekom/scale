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
});
