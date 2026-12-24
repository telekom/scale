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

test.describe('scale-switch', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-switch></scale-switch>');
    const element = page.locator('scale-switch');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('has the default sizes', async ({ page }) => {
    await page.setContent(
      '<scale-switch></scale-switch><scale-switch size="small"></scale-switch>'
    );
    const toggles = page.locator('scale-switch .switch__toggle');
    await expect(toggles.nth(0)).toHaveCSS('width', '56px');
    await expect(toggles.nth(0)).toHaveCSS('height', '32px');
    await expect(toggles.nth(1)).toHaveCSS('width', '42px');
    await expect(toggles.nth(1)).toHaveCSS('height', '24px');
  });

  test('uses --width and --height set on the host', async ({ page }) => {
    await page.setContent(
      `<scale-switch style="--width: 80px; --height: 40px"></scale-switch>
       <scale-switch size="small" style="--width: 60px; --height: 30px"></scale-switch>`
    );
    const toggles = page.locator('scale-switch .switch__toggle');
    await expect(toggles.nth(0)).toHaveCSS('width', '80px');
    await expect(toggles.nth(0)).toHaveCSS('height', '40px');
    await expect(toggles.nth(1)).toHaveCSS('width', '60px');
    await expect(toggles.nth(1)).toHaveCSS('height', '30px');
  });

  test('follows a size change made with the property', async ({ page }) => {
    await page.setContent('<scale-switch></scale-switch>');
    await page
      .locator('scale-switch')
      .evaluate((el: any) => (el.size = 'small'));
    await page.waitForChanges();
    await expect(page.locator('scale-switch .switch__toggle')).toHaveCSS(
      'width',
      '42px'
    );
  });

  // it('should not toggle to active when switch is disabled ', async () => {
  //   const page = await newE2EPage({
  //     html: `<t-switch disabled="true" active="false"></t-switch>`,
  //   });
  //   const ele = page.locator('t-switch .switch');
  //   await ele.click();
  //   expect(ele).not.toContain('.switch--active');
  // });
});
