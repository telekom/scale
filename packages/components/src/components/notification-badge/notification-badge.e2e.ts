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

test.describe('scale-notification-badge', () => {
  test('with a click handler it is a button that works with the keyboard', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-notification-badge label="5" type="text"><b>Service</b></scale-notification-badge>'
    );
    await page.locator('scale-notification-badge').evaluate((el: any) => {
      (window as any).clicks = 0;
      el.clickHandler = () => (window as any).clicks++;
    });
    const badge = page.getByRole('button');
    await expect(badge).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(badge).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press(' ');
    expect(await page.evaluate(() => (window as any).clicks)).toBe(2);
  });

  test('keys on slotted focusable content do not call the click handler', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-notification-badge label="5" type="text"><button type="button">Inner</button></scale-notification-badge>'
    );
    await page.locator('scale-notification-badge').evaluate((el: any) => {
      (window as any).clicks = 0;
      el.clickHandler = (event: Event) => {
        if (event.type === 'keydown') {
          (window as any).clicks++;
        }
      };
    });
    await page.getByRole('button', { name: 'Inner', exact: true }).focus();
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => (window as any).clicks)).toBe(0);
  });

  test('without a click handler it has no button role', async ({ page }) => {
    await page.setContent(
      '<scale-notification-badge label="5"><span>Icon</span></scale-notification-badge>'
    );
    await expect(page.locator('scale-notification-badge')).toHaveClass(
      /hydrated/
    );
    await expect(page.getByRole('button')).toHaveCount(0);
  });
});
