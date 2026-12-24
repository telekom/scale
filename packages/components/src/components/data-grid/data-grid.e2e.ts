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

// Horizontal offset (px) of the visible cell content from the left edge of
// each body cell, for one column per alignment: unset, left, center, right.
const measureOffsets = async (page, field, value, contentSelector) => {
  await page.setContent('<scale-data-grid></scale-data-grid>');
  await page.evaluate(
    ({ baseField, cellValue }) => {
      const grid = document.querySelector('scale-data-grid') as any;
      grid.fields = [undefined, 'left', 'center', 'right'].map((textAlign) => ({
        ...baseField,
        label: `align ${textAlign}`,
        width: 300,
        ...(textAlign ? { textAlign } : {}),
      }));
      grid.rows = [[cellValue, cellValue, cellValue, cellValue]];
    },
    { baseField: field, cellValue: value }
  );
  await page.waitForChanges();
  await page.waitForFunction(
    (selector) =>
      document
        .querySelector('scale-data-grid')
        .shadowRoot.querySelectorAll(`.tbody .tbody__cell ${selector}`)
        .length === 4,
    contentSelector
  );
  return page.evaluate((selector) => {
    const cells = document
      .querySelector('scale-data-grid')
      .shadowRoot.querySelectorAll('.tbody .tbody__cell');
    return Array.from(cells).map((td: Element) => {
      // Measure the rendered content, not the (maybe full-width) element box
      const range = document.createRange();
      range.selectNodeContents(td.querySelector(selector));
      return Math.round(
        range.getBoundingClientRect().left - td.getBoundingClientRect().left
      );
    });
  }, contentSelector);
};

const expectAligned = ([unset, left, center, right]: number[]) => {
  expect(left).toBe(unset);
  expect(center).toBeGreaterThan(left + 50);
  expect(right).toBeGreaterThan(center + 50);
};

test.describe('scale-data-grid textAlign', () => {
  test.use({ viewport: { width: 1600, height: 600 } });

  test('aligns text cells', async ({ page }) => {
    expectAligned(
      await measureOffsets(
        page,
        { type: 'text' },
        'Short',
        '.tbody__text-cell p'
      )
    );
  });

  test('aligns text cells with a prefix icon', async ({ page }) => {
    expectAligned(
      await measureOffsets(
        page,
        { type: 'text', iconPrefix: 'action-download' },
        'Short',
        '.tbody__text-cell-prefix'
      )
    );
  });

  test('aligns checkbox cells', async ({ page }) => {
    expectAligned(
      await measureOffsets(
        page,
        { type: 'checkbox' },
        true,
        "scale-checkbox [part='checkbox']"
      )
    );
  });

  test('aligns date cells', async ({ page }) => {
    expectAligned(
      await measureOffsets(page, { type: 'date' }, '01.02.2024', 'p')
    );
  });

  test('keeps number cells right-aligned by default', async ({ page }) => {
    const [unset, left, center, right] = await measureOffsets(
      page,
      { type: 'number' },
      12,
      'p'
    );
    expect(unset).toBe(right);
    expect(center).toBeLessThan(right - 50);
    expect(left).toBeLessThan(center - 50);
  });
});
