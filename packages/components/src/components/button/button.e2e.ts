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

test.describe('scale-button', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-button>Click me!</scale-button>');
    const element = page.locator('scale-button');
    await expect(element).toHaveClass(/hydrated/);
  });

  test('should set tabindex on its inner element', async ({ page }) => {
    await page.setContent(
      '<scale-button inner-tabindex="5">Click me!</scale-button>'
    );
    const button = page.locator('scale-button button');
    await expect(button).toHaveAttribute('tabindex', '5');
  });

  test('should allow submitting forms with the Enter key', async ({ page }) => {
    await page.setContent(`
      <form>
        <input type="text" name="a" />
        <input type="text" name="b" />
        <scale-button>Submit</scale-button>
      </form>
    `);
    const spy = await page.spyOnEvent('submit');
    await page.locator('input[name="a"]').press('Enter');
    await expect(spy).toHaveReceivedEvent();
  });
});
