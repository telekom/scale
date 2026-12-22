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

test.describe('scale-helper-text', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-helper-text>default</scale-helper-text>');
    const element = page.locator('scale-helper-text');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('uses the dark-mode danger token', async ({ page }) => {
    await page.setContent(
      '<div data-mode="dark"><scale-helper-text variant="danger">default</scale-helper-text></div>'
    );
    const element = page.locator('scale-helper-text');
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

    const color = await element.evaluate(
      (helperText: HTMLElement) =>
        getComputedStyle(
          helperText.shadowRoot.querySelector('.helper-text') as HTMLElement
        ).color
    );

    expect(color).toBe(expectedColor);
  });
});
