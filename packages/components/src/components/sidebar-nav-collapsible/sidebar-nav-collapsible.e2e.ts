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

test.describe('scale-sidebar-nav-collapsible', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-sidebar-nav-collapsible/>');
    const element = page.locator('scale-sidebar-nav-collapsible');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('makes the label bold when bold is set', async ({ page }) => {
    // The design tokens are not loaded in the test page, so set the one we need
    await page.setContent(`
      <style>:root { --telekom-typography-font-weight-bold: 700; }</style>
      <scale-sidebar-nav-collapsible id="normal" label="Normal" nesting-level="2"></scale-sidebar-nav-collapsible>
      <scale-sidebar-nav-collapsible id="bold" label="Bold" nesting-level="2" bold></scale-sidebar-nav-collapsible>
    `);
    await page.waitForChanges();
    const fontWeight = (id: string) =>
      page.evaluate(
        (selector) =>
          getComputedStyle(
            document
              .querySelector(selector)
              .shadowRoot.querySelector('.sidebar-nav-collapsible__button')
          ).fontWeight,
        `#${id}`
      );
    const normal = Number(await fontWeight('normal'));
    const bold = Number(await fontWeight('bold'));
    expect(bold).toBeGreaterThan(normal);
  });
});
