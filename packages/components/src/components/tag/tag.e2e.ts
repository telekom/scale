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

test.describe('scale-tag', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-tag>Click me!</scale-tag>');
    const element = page.locator('scale-tag');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test.describe('Accessibility', () => {
    test('should keep read-only tags out of the tab order', async ({
      page,
    }) => {
      await page.setContent(`
        <div>
          <button id="before">Before</button>
          <scale-tag id="tag1">Tag 1</scale-tag>
          <scale-tag id="tag2">Tag 2</scale-tag>
          <button id="after">After</button>
        </div>
      `);
      await expect(page.locator('#tag1')).toHaveClass(/(^|\s)hydrated(\s|$)/);
      await expect(page.locator('#tag2')).toHaveClass(/(^|\s)hydrated(\s|$)/);

      await page.focus('#before');
      await page.keyboard.press('Tab');
      await page.waitForChanges();

      const activeElementId = await page.evaluate(
        () => document.activeElement.id
      );
      expect(activeElementId).toBe('after');
    });

    test('should not emit option semantics without a listbox owner', async ({
      page,
    }) => {
      await page.setContent(`
        <div>
          <scale-tag id="tag1">Tag 1</scale-tag>
          <scale-tag id="tag2">Tag 2</scale-tag>
        </div>
      `);

      const firstTag = page.locator('#tag1');
      const secondTag = page.locator('#tag2');
      await expect(firstTag).toHaveClass(/(^|\s)hydrated(\s|$)/);
      await expect(secondTag).toHaveClass(/(^|\s)hydrated(\s|$)/);

      expect(await firstTag.getAttribute('role')).toBeNull();
      expect(await firstTag.getAttribute('aria-selected')).toBeNull();
      expect(await secondTag.getAttribute('role')).toBeNull();
      expect(await secondTag.getAttribute('aria-selected')).toBeNull();
    });

    test('should expose wrapped read-only tags without making them tabbable', async ({
      page,
    }) => {
      await page.setContent(`
        <ul>
          <li><scale-tag id="tag1">Tag 1</scale-tag></li>
          <li><scale-tag id="tag2" disabled>Tag 2</scale-tag></li>
          <li><scale-tag id="tag3">Tag 3</scale-tag></li>
        </ul>
      `);

      const tags = page.locator('scale-tag');
      await expect(tags).toHaveCount(3);
      await expect(tags.nth(2)).toHaveClass(/(^|\s)hydrated(\s|$)/);

      expect(await tags.nth(0).getAttribute('tabindex')).toBeNull();
      expect(await tags.nth(1).getAttribute('tabindex')).toBeNull();
      expect(await tags.nth(2).getAttribute('tabindex')).toBeNull();
      expect(await tags.nth(0).getAttribute('aria-label')).toBe('Tag 1');
      expect(await tags.nth(1).getAttribute('aria-disabled')).toBe('true');
      expect(await tags.nth(1).getAttribute('aria-label')).toBe('Tag 2');
      expect(await tags.nth(2).getAttribute('aria-label')).toBe('Tag 3');
    });

    test('should keep href and dismissable tags interactive without host tab stops', async ({
      page,
    }) => {
      await page.setContent(`
        <div>
          <button id="before">Before</button>
          <scale-tag id="link-tag" href="#target">Link tag</scale-tag>
          <scale-tag id="dismissable-tag" dismissable dismiss-text="Remove tag">
            Dismissable tag
          </scale-tag>
          <button id="after">After</button>
        </div>
      `);

      const linkTag = page.locator('#link-tag');
      const dismissableTag = page.locator('#dismissable-tag');
      const link = page.locator('#link-tag a');
      const button = page.locator('#dismissable-tag button');
      await expect(link).toBeAttached();
      await expect(button).toBeAttached();

      expect(await linkTag.getAttribute('tabindex')).toBeNull();
      expect(await dismissableTag.getAttribute('tabindex')).toBeNull();
      expect(await link.getAttribute('href')).toBe('#target');
      expect(await button.getAttribute('aria-label')).toBe('Remove tag');

      await page.focus('#before');
      await page.keyboard.press('Tab');
      const activeElementTagName = await page.evaluate(() =>
        document.activeElement.shadowRoot.activeElement.tagName.toLowerCase()
      );

      expect(activeElementTagName).toBe('a');
    });
  });
});
