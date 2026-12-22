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

test.describe('scale-checkbox', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-checkbox/>');
    const element = page.locator('scale-checkbox');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('uses the dark-mode danger helper text color', async ({ page }) => {
    await page.setContent(
      '<div data-mode="dark"><scale-checkbox label="Label" helper-text="This is the error message" invalid></scale-checkbox></div>'
    );
    const element = page.locator('scale-checkbox');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);

    const expectedColor = await page
      .locator('[data-mode="dark"]')
      .evaluate((modeElement: HTMLElement) => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--scl-color-form-error-message)';
        modeElement.appendChild(probe);
        const computedColor = getComputedStyle(probe).color;
        probe.remove();
        return computedColor;
      });

    const color = await page
      .locator('scale-checkbox [part="helper-text"]')
      .evaluate(
        (helperText: HTMLElement) => getComputedStyle(helperText).color
      );

    expect(color).toBe(expectedColor);
  });

  test('should submit the native default checkbox value after user interaction', async ({
    page,
  }) => {
    await page.setContent(`
      <form>
        <scale-checkbox
          name="scale-checkbox"
          label="Scale checkbox"
        ></scale-checkbox>
      </form>
    `);

    // The native input is visually covered by its label, so click it directly.
    await page.locator('scale-checkbox input').click({ force: true });
    await page.waitForChanges();

    const formEntries = await page.evaluate(() =>
      Array.from(new FormData(document.querySelector('form')).entries())
    );

    expect(formEntries).toEqual([['scale-checkbox', 'on']]);
  });

  test('should preserve an explicitly provided checkbox value in forms', async ({
    page,
  }) => {
    await page.setContent(`
      <form>
        <scale-checkbox
          checked
          name="scale-checkbox"
          value="newsletter"
          label="Scale checkbox"
        ></scale-checkbox>
      </form>
    `);
    await page.waitForChanges();

    const formEntries = await page.evaluate(() =>
      Array.from(new FormData(document.querySelector('form')).entries())
    );

    expect(formEntries).toEqual([['scale-checkbox', 'newsletter']]);
  });
});
