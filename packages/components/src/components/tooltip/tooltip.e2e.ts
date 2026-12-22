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

test.describe('scale-tooltip', () => {
  test('does not measure the trigger while closed', async ({ page }) => {
    await page.setContent('');
    const reads = await page.evaluateHandle(() => {
      const host = document.createElement('scale-tooltip');
      const trigger = document.createElement('scale-button');
      const measure = trigger.getBoundingClientRect.bind(trigger);
      let count = 0;
      trigger.getBoundingClientRect = () => {
        count++;
        return measure();
      };
      host.append(trigger);
      document.body.append(host);
      return () => count;
    });
    const readCount = () => reads.evaluate((count) => count());
    const tooltip = page.locator('scale-tooltip');
    await page.waitForChanges();
    expect(await readCount()).toBe(0);

    await tooltip.evaluate((el) => el.setAttribute('content', 'Updated'));
    await page.waitForChanges();
    expect(await readCount()).toBe(0);

    await tooltip.evaluate((el: HTMLScaleTooltipElement) => el.showTooltip());
    await page.waitForChanges();
    const openReads = await readCount();
    expect(openReads).toBeGreaterThan(0);

    await tooltip.evaluate((el) => el.setAttribute('distance', '20'));
    await page.waitForChanges();
    const updatedReads = await readCount();
    expect(updatedReads).toBeGreaterThan(openReads);

    await tooltip.evaluate((el: HTMLScaleTooltipElement) => el.hideTooltip());
    await page.waitForChanges();
    expect(await readCount()).toBe(updatedReads);
  });

  for (const action of ['hover', 'focus', 'showTooltip', 'opened']) {
    test(`positions on first ${action}`, async ({ page }) => {
      await page.setContent(`
        <scale-tooltip placement="bottom" content="Details">
          <button style="margin: 100px">More</button>
        </scale-tooltip>
      `);
      await page.waitForChanges();
      const trigger = page.locator('button');
      const tooltip = page.locator('scale-tooltip');
      if (action === 'hover') {
        await trigger.hover();
      } else if (action === 'focus') {
        await page.keyboard.press('Tab');
      } else if (action === 'showTooltip') {
        await tooltip.evaluate((el: HTMLScaleTooltipElement) =>
          el.showTooltip()
        );
      } else {
        await tooltip.evaluate((el: HTMLScaleTooltipElement) => {
          el.opened = true;
        });
      }
      await page.waitForChanges();
      const popup = page.getByRole('tooltip');
      const button = await trigger.boundingBox();
      const box = await popup.boundingBox();
      expect(box.y - button.y - button.height).toBeCloseTo(10);
      expect(
        Math.abs(box.x + box.width / 2 - button.x - button.width / 2)
      ).toBeLessThanOrEqual(1);
    });
  }

  test('keeps a bottom tooltip horizontally centered on an icon trigger near the viewport edge', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 240 });
    await page.setContent(`
      <div style="padding: 40px 0 0 36px;">
        <scale-tooltip opened placement="bottom" content="SEPA-Lastschrift">
          <span id="trigger" style="display:inline-flex;width:36px;height:36px;"></span>
        </scale-tooltip>
      </div>
    `);
    await page.waitForChanges();
    await page.evaluate(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    const geometry = await page.evaluate(() => {
      const trigger = document.querySelector('#trigger');
      const tooltip = document
        .querySelector('scale-tooltip')
        .shadowRoot.querySelector('[part="tooltip"]');
      const triggerRect = trigger.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();

      return {
        gap: Math.round(tooltipRect.top - triggerRect.bottom),
        centerDelta: Math.round(
          tooltipRect.left +
            tooltipRect.width / 2 -
            (triggerRect.left + triggerRect.width / 2)
        ),
      };
    });

    expect(geometry.gap).toBe(10);
    expect(Math.abs(geometry.centerDelta)).toBeLessThanOrEqual(1);
  });
});
