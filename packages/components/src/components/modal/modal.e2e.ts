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
    await page.setContent(
      '<scale-modal heading="Hello" opened allow-injecting-style-to-body>Content</scale-modal>'
    );
    await page.waitForChanges();
    expect(
      await page.evaluate(() =>
        document.body.style.getPropertyValue('overflow')
      )
    ).toBe('hidden');

    // the Escape key handler is registered, so the modal can be closed
    await page.$eval('scale-modal', (el) =>
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    );
    await page.waitForChanges();
    const element = await page.find('scale-modal');
    expect(await element.getProperty('opened')).toBe(false);
  });
});
