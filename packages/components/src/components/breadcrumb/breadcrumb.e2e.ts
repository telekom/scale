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

test.describe('scale-breadcrumb', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-breadcrumb/>');
    const element = page.locator('scale-breadcrumb');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('should set aria-label="Breadcrumb" on its nav element', async ({
    page,
  }) => {
    await page.setContent('<scale-breadcrumb/>');
    const element = page.locator('scale-breadcrumb nav');
    await expect(element).toHaveAttribute('aria-label', 'Breadcrumb');
  });

  test('should accept a custom separator via prop', async ({ page }) => {
    await page.setContent(`
      <scale-breadcrumb separator="/">
        <a href="/a">A</a>
        <a href="/b">B</a>
      </scale-breadcrumb>
    `);
    const element = page.locator('scale-breadcrumb span').first();
    await expect(element).toHaveText('/');
  });

  test('should accept a custom separator via slot', async ({ page }) => {
    await page.setContent(`
      <scale-breadcrumb separator="/">
        <span slot="separator">
          <span>/</span>
        </span>
        <a href="/a">A</a>
        <a href="/b">B</a>
      </scale-breadcrumb>
    `);
    // Scope to the separator in the shadow DOM. A plain `span` locator matches the
    // light-DOM slot content first, so the check could not fail.
    const separator = page
      .locator('scale-breadcrumb .breadcrumb__separator')
      .first();
    await expect(separator).toBeAttached();
    expect((await separator.innerHTML()).trim()).toBe('<span>/</span>');
    await expect(page.locator('scale-breadcrumb li')).toHaveCount(2);
  });

  test('should add aria-current="page" attribute to last item, when link', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-breadcrumb separator="/">
        <a href="/a">A</a>
        <a href="/b">B</a>
      </scale-breadcrumb>
    `);
    const element = page.locator('scale-breadcrumb li:last-child a');
    await expect(element).toHaveAttribute('aria-current', 'page');
  });

  test('should render last item as plain text when no href is found', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-breadcrumb separator="/">
        <a href="/a">A</a>
        <span>B</span>
      </scale-breadcrumb>
    `);
    const element = page.locator('scale-breadcrumb li:last-child span');
    await expect(element).toHaveText('B');
  });
});
