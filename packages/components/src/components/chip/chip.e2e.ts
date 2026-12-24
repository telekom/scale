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

const hydrated = /(^|\s)hydrated(\s|$)/;

test.describe('scale-chip', () => {
  test('accepts an icon slotted directly into chip-icon', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });

    await page.setContent(`
      <scale-chip selected>
        <scale-icon-content-heart slot="chip-icon" size="24"></scale-icon-content-heart>
        Label
      </scale-chip>`);
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    const icon = page.locator('scale-chip > scale-icon-content-heart');

    await expect(icon).toHaveAttribute('size', '16');
    // The icon reflects its boolean prop after it upgrades, so check the prop.
    await expect.poll(() => icon.evaluate((el: any) => el.selected)).toBe(true);
    expect(errors).toEqual([]);
  });

  test('still supports an icon wrapped in a chip-icon element', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-chip>
        <div slot="chip-icon"><scale-icon-content-heart size="24"></scale-icon-content-heart></div>
        Label
      </scale-chip>`);
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    const icon = page.locator('scale-chip scale-icon-content-heart');
    await expect(icon).toHaveAttribute('size', '16');
    await expect
      .poll(() => icon.evaluate((el: any) => el.selected))
      .toBe(false);
  });

  test('shows the label prop when there is no slotted text', async ({
    page,
  }) => {
    await page.setContent('<scale-chip label="From prop"></scale-chip>');
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    await expect(page.locator('scale-chip .chip-label')).toHaveText(
      'From prop'
    );
  });

  test('shows the label prop next to a slotted icon (whitespace only text)', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-chip label="From prop">
        <scale-icon-content-heart slot="chip-icon"></scale-icon-content-heart>
      </scale-chip>`);
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    const label = page.locator('scale-chip .chip-label');
    await expect(label).toBeVisible();
    const width = await label.evaluate(
      (el) => el.getBoundingClientRect().width
    );
    expect(width).toBeGreaterThan(20);
  });

  test('shows the label prop when slotted text is removed', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-chip label="From prop">From slot</scale-chip>'
    );
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    const label = page.locator('scale-chip .chip-label');
    const widthWithText = await label.evaluate(
      (el) => el.getBoundingClientRect().width
    );

    await page.locator('scale-chip').evaluate((el) => (el.textContent = ' '));
    await page.waitForChanges();

    await expect(label).toBeVisible();
    const width = await label.evaluate(
      (el) => el.getBoundingClientRect().width
    );
    expect(width).toBeGreaterThan(20);
    expect(width).not.toBe(widthWithText);
  });

  test('slotted text wins over the label prop', async ({ page }) => {
    await page.setContent(
      '<scale-chip label="From prop">From slot</scale-chip>'
    );
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    // The label is only fallback content: with slotted text the chip looks
    // the same as a chip without the label prop.
    const widths = await page.evaluate(async () => {
      const make = (html: string) => {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = html;
        document.body.appendChild(wrapper);
        return wrapper.firstElementChild as HTMLElement & {
          componentOnReady: () => Promise<unknown>;
        };
      };
      const withLabel = make(
        '<scale-chip label="From prop">From slot</scale-chip>'
      );
      const withoutLabel = make('<scale-chip>From slot</scale-chip>');
      await Promise.all([
        withLabel.componentOnReady(),
        withoutLabel.componentOnReady(),
      ]);
      const slot = withLabel.shadowRoot.querySelector(
        '.chip-label slot'
      ) as HTMLSlotElement;
      return {
        assigned: slot.assignedNodes().length,
        withLabel: withLabel.getBoundingClientRect().width,
        withoutLabel: withoutLabel.getBoundingClientRect().width,
      };
    });
    expect(widths.assigned).toBeGreaterThan(0);
    expect(widths.withLabel).toBe(widths.withoutLabel);
  });

  test('selected disabled outline chip keeps the outline style', async ({
    page,
  }) => {
    // The design tokens are needed for the computed border and background.
    await page.setContent(`
      <link rel="stylesheet" href="/build/scale-components.css" />
      <scale-chip variant="outline" selected disabled>Outline</scale-chip>
      <scale-chip variant="standard" selected disabled>Standard</scale-chip>`);
    await expect(page.locator('scale-chip').first()).toHaveClass(hydrated);

    const style = (index: number) =>
      page
        .locator('scale-chip')
        .nth(index)
        .evaluate((el) => {
          const base = el.shadowRoot.querySelector('[part~="base"]');
          const cs = getComputedStyle(base);
          return {
            borderStyle: cs.borderTopStyle,
            background: cs.backgroundColor,
          };
        });

    const outline = await style(0);
    const standard = await style(1);
    expect(outline.borderStyle).toBe('solid');
    expect(standard.borderStyle).toBe('none');
    expect(outline.background).not.toBe(standard.background);
  });

  // The text that the label prop renders next to the default slot.
  const fallbackText = (page) =>
    page.locator('scale-chip').evaluate((el) => {
      let text = '';
      el.shadowRoot.querySelector('.chip-label').childNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          text += node.textContent;
        }
      });
      return text;
    });

  test('treats an empty slot attribute as the default slot', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-chip label="Fallback"><span slot="">Label</span></scale-chip>'
    );
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    expect(await fallbackText(page)).toBe('');
  });

  test('shows the label prop when a child moves to another slot', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-chip label="Fallback"><span id="content">Label</span></scale-chip>'
    );
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);
    expect(await fallbackText(page)).toBe('');

    await page
      .locator('#content')
      .evaluate((el) => el.setAttribute('slot', 'chip-icon'));
    await page.waitForChanges();

    expect(await fallbackText(page)).toBe('Fallback');
  });

  test('sets the size and selected state of an icon added later', async ({
    page,
  }) => {
    await page.setContent('<scale-chip selected>Label</scale-chip>');
    await expect(page.locator('scale-chip')).toHaveClass(hydrated);

    await page.locator('scale-chip').evaluate((el) => {
      const heart = document.createElement('scale-icon-content-heart');
      heart.setAttribute('slot', 'chip-icon');
      heart.setAttribute('size', '24');
      el.appendChild(heart);
    });
    await page.waitForChanges();

    const icon = page.locator('scale-chip > scale-icon-content-heart');
    await expect(icon).toHaveAttribute('size', '16');
    await expect.poll(() => icon.evaluate((el: any) => el.selected)).toBe(true);
  });
});
