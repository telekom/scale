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

  it('runs the open logic when it is opened on first render', async () => {
    const page = await newE2EPage();
    // Count `scale-open` from the start, the open logic runs on first load
    await page.evaluateOnNewDocument(() => {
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
      { timeout: 5000 }
    );
    expect(await page.evaluate(() => (window as any).scaleOpenCount)).toBe(1);
    expect(
      await page.evaluate(() =>
        document.body.style.getPropertyValue('overflow')
      )
    ).toBe('hidden');

    const focusedPart = () =>
      page.evaluate(() =>
        document
          .querySelector('scale-modal')
          .shadowRoot.activeElement?.getAttribute('part')
      );
    // the first (and only) focusable control receives focus
    expect(await focusedPart()).toBe('close-button');
    // Tab and Shift+Tab stay inside the modal (focus trap)
    await page.keyboard.press('Tab');
    expect(await focusedPart()).toBe('close-button');
    await page.keyboard.down('Shift');
    await page.keyboard.press('Tab');
    await page.keyboard.up('Shift');
    expect(await focusedPart()).toBe('close-button');

    // the Escape key handler is registered, so the modal can be closed
    await page.keyboard.press('Escape');
    await page.waitForChanges();
    const element = await page.find('scale-modal');
    expect(await element.getProperty('opened')).toBe(false);
  });
});
