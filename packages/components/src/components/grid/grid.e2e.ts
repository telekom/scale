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

const cssVar = (selector: string, name: string) =>
  `document.querySelector('${selector}').style.getPropertyValue('${name}')`;

test.describe('scale-grid', () => {
  test('keeps the style attribute of the host', async ({ page }) => {
    await page.setContent(
      '<scale-grid columns="6" style="background-color: rgb(255, 0, 0)"></scale-grid>'
    );
    const grid = page.locator('scale-grid');
    await expect(grid).toHaveClass(/(^|\s)hydrated(\s|$)/);
    await expect(grid).toHaveCSS('background-color', 'rgb(255, 0, 0)');
    expect(await page.evaluate(cssVar('scale-grid', '--columns-sm'))).toBe('6');
  });

  test('updates the layout when props change', async ({ page }) => {
    await page.setContent(
      '<scale-grid columns="2" max-width="500px"></scale-grid>'
    );
    const grid = page.locator('scale-grid');
    await expect(grid).toHaveClass(/(^|\s)hydrated(\s|$)/);
    expect(await page.evaluate(cssVar('scale-grid', '--columns-sm'))).toBe('2');

    await grid.evaluate((el: any) => {
      el.columns = '3,6';
      el.gutterY = '4px';
      el.maxWidth = undefined;
    });
    await page.waitForChanges();

    expect(await page.evaluate(cssVar('scale-grid', '--columns-sm'))).toBe('3');
    expect(await page.evaluate(cssVar('scale-grid', '--columns-md'))).toBe('6');
    expect(await page.evaluate(cssVar('scale-grid', '--gutter-y-sm'))).toBe(
      '4px'
    );
    expect(await page.evaluate(cssVar('scale-grid', '--max-width'))).toBe('');
  });
});

test.describe('scale-grid-item', () => {
  test('keeps the style attribute of the host', async ({ page }) => {
    await page.setContent(
      '<scale-grid><scale-grid-item style="background-color: rgb(255, 0, 0)">A</scale-grid-item></scale-grid>'
    );
    const item = page.locator('scale-grid-item');
    await expect(item).toHaveClass(/(^|\s)hydrated(\s|$)/);
    await expect(item).toHaveCSS('background-color', 'rgb(255, 0, 0)');
  });

  test('updates the layout when props change', async ({ page }) => {
    await page.setContent(
      '<scale-grid><scale-grid-item size="2">A</scale-grid-item></scale-grid>'
    );
    const item = page.locator('scale-grid-item');
    await expect(item).toHaveClass(/(^|\s)hydrated(\s|$)/);
    expect(await page.evaluate(cssVar('scale-grid-item', '--size-sm'))).toBe(
      '2'
    );

    await item.evaluate((el: any) => {
      el.size = '3';
      el.offset = '2';
    });
    await page.waitForChanges();

    expect(await page.evaluate(cssVar('scale-grid-item', '--size-sm'))).toBe(
      '3'
    );
    expect(await page.evaluate(cssVar('scale-grid-item', '--offset-sm'))).toBe(
      '2'
    );
  });
});
