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

const headingStyle = (page, columnId: string) =>
  page.evaluate((id) => {
    const heading = document
      .getElementById(id)
      .shadowRoot.querySelector('[part~="heading-button"]');
    const style = getComputedStyle(heading);
    return { color: style.color, fontWeight: style.fontWeight };
  }, columnId);

const linkColor = (page, columnId: string) =>
  page.evaluate(
    (id) => getComputedStyle(document.querySelector(`#${id} a`)).color,
    columnId
  );

test.describe('scale-telekom-footer-extended-navigation', () => {
  test('renders', async ({ page }) => {
    await page.setContent(
      '<scale-telekom-footer-extended-navigation></scale-telekom-footer-extended-navigation>'
    );
    const element = page.locator('scale-telekom-footer-extended-navigation');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('uses the heading and link custom properties set by the user', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-telekom-footer-extended-navigation
        style="--heading-color: rgb(0, 128, 0); --heading-weight: 300; --link-color: rgb(0, 0, 255)"
      >
        <scale-telekom-footer-extended-navigation-column id="from-footer" heading="Footer">
          <ul><li><a href="#">Link</a></li></ul>
        </scale-telekom-footer-extended-navigation-column>
        <scale-telekom-footer-extended-navigation-column
          id="from-column"
          heading="Column"
          style="--heading-color: rgb(255, 0, 0); --link-color: rgb(255, 0, 0)"
        >
          <ul><li><a href="#">Link</a></li></ul>
        </scale-telekom-footer-extended-navigation-column>
      </scale-telekom-footer-extended-navigation>
    `);
    await page.waitForChanges();

    expect(await headingStyle(page, 'from-footer')).toEqual({
      color: 'rgb(0, 128, 0)',
      fontWeight: '300',
    });
    expect(await linkColor(page, 'from-footer')).toBe('rgb(0, 0, 255)');

    expect((await headingStyle(page, 'from-column')).color).toBe(
      'rgb(255, 0, 0)'
    );
    expect(await linkColor(page, 'from-column')).toBe('rgb(255, 0, 0)');
  });

  test('uses the custom properties set in a stylesheet with the tag name', async ({
    page,
  }) => {
    await page.setContent(`
      <style>
        scale-telekom-footer-extended-navigation {
          --heading-color: rgb(0, 128, 0);
          --heading-weight: 300;
          --link-color: rgb(0, 0, 255);
        }
      </style>
      <scale-telekom-footer-extended-navigation>
        <scale-telekom-footer-extended-navigation-column id="from-stylesheet" heading="Footer">
          <ul><li><a href="#">Link</a></li></ul>
        </scale-telekom-footer-extended-navigation-column>
      </scale-telekom-footer-extended-navigation>
    `);
    await page.waitForChanges();

    expect(await headingStyle(page, 'from-stylesheet')).toEqual({
      color: 'rgb(0, 128, 0)',
      fontWeight: '300',
    });
    expect(await linkColor(page, 'from-stylesheet')).toBe('rgb(0, 0, 255)');
  });

  test('does not use custom properties set higher up on the page', async ({
    page,
  }) => {
    await page.setContent(`
      <style>
        :root {
          --telekom-color-text-and-icon-standard: rgb(1, 2, 3);
          --telekom-typography-font-weight-bold: 700;
        }
        body { --heading-color: rgb(255, 0, 0); --heading-weight: 100; --link-color: rgb(255, 0, 0); }
      </style>
      <scale-telekom-footer-extended-navigation>
        <scale-telekom-footer-extended-navigation-column id="page-vars" heading="Footer">
          <ul><li><a href="#">Link</a></li></ul>
        </scale-telekom-footer-extended-navigation-column>
      </scale-telekom-footer-extended-navigation>
    `);
    await page.waitForChanges();

    expect(await headingStyle(page, 'page-vars')).toEqual({
      color: 'rgb(1, 2, 3)',
      fontWeight: '700',
    });
    expect(await linkColor(page, 'page-vars')).toBe('rgb(1, 2, 3)');
  });

  test('keeps the default heading style', async ({ page }) => {
    // The design tokens are not loaded in the test page, so set the ones we need
    await page.setContent(`
      <style>
        :root {
          --telekom-color-text-and-icon-standard: rgb(1, 2, 3);
          --telekom-typography-font-weight-bold: 700;
        }
      </style>
      <scale-telekom-footer-extended-navigation>
        <scale-telekom-footer-extended-navigation-column id="default" heading="Default">
          <ul><li><a href="#">Link</a></li></ul>
        </scale-telekom-footer-extended-navigation-column>
      </scale-telekom-footer-extended-navigation>
      <div id="reference" style="color: var(--telekom-color-text-and-icon-standard); font-weight: var(--telekom-typography-font-weight-bold)"></div>
    `);
    await page.waitForChanges();

    const reference = await page.evaluate(() => {
      const style = getComputedStyle(document.getElementById('reference'));
      return { color: style.color, fontWeight: style.fontWeight };
    });
    expect(reference).toEqual({ color: 'rgb(1, 2, 3)', fontWeight: '700' });
    expect(await headingStyle(page, 'default')).toEqual(reference);
    expect(await linkColor(page, 'default')).toBe(reference.color);
  });
});
