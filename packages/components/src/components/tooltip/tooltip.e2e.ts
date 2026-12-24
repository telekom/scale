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
  test('describes a native trigger with the tooltip content', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    await expect(button).toHaveAccessibleDescription('Details');

    await page
      .locator('scale-tooltip')
      .evaluate((el) => el.setAttribute('content', 'Updated'));
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('Updated');

    await page
      .locator('scale-tooltip')
      .evaluate((el: HTMLScaleTooltipElement) => (el.disabled = true));
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('');
  });

  test('describes the focusable element of a scale-button trigger', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <scale-button>More</scale-button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    await expect(button).toHaveAccessibleDescription('Details');
    // Keyboard focus lands on the described element
    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();

    // The browser itself exposes the description to assistive technology
    const cdp = await page.context().newCDPSession(page);
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const node = nodes.find(
      (x) => x.role?.value === 'button' && x.name?.value === 'More'
    );
    expect(node?.description?.value).toBe('Details');
  });

  test('describes the trigger with the slotted content', async ({ page }) => {
    await page.setContent(`
      <scale-tooltip trigger="click">
        <button>More</button>
        <span slot="content">Rich <b>text</b></span>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    await expect(
      page.getByRole('button', { name: 'More' })
    ).toHaveAccessibleDescription('Rich text');
  });

  test('keeps a description that the author set on the trigger', async ({
    page,
  }) => {
    await page.setContent(`
      <p id="own">Own description</p>
      <scale-tooltip content="Details">
        <button aria-describedby="own">More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    await expect(button).toHaveAccessibleDescription('Own description');
    await expect(button).not.toHaveAttribute('aria-description');
  });

  test('removes its description when it is removed', async ({ page }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    await page.evaluate(() => {
      const tooltip = document.querySelector('scale-tooltip');
      document.body.append(tooltip.querySelector('button'));
      tooltip.remove();
    });
    await expect(
      page.getByRole('button', { name: 'More' })
    ).toHaveAccessibleDescription('');
  });

  test('emits scale-show and scale-hide', async ({ page }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const show = await page.spyOnEvent('scale-show');
    const hide = await page.spyOnEvent('scale-hide');
    const tooltip = page.locator('scale-tooltip');

    await tooltip.evaluate((el: HTMLScaleTooltipElement) => el.showTooltip());
    await page.waitForChanges();
    expect(show).toHaveReceivedEventTimes(1);
    expect(hide).toHaveReceivedEventTimes(0);

    await tooltip.evaluate((el: HTMLScaleTooltipElement) => el.hideTooltip());
    await page.waitForChanges();
    expect(show).toHaveReceivedEventTimes(1);
    expect(hide).toHaveReceivedEventTimes(1);
  });

  test('does not emit scale-show when scale-before-show is prevented', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const show = await page.spyOnEvent('scale-show');
    const tooltip = page.locator('scale-tooltip');
    await tooltip.evaluate((el: HTMLScaleTooltipElement) => {
      el.addEventListener('scale-before-show', (e) => e.preventDefault());
      return el.showTooltip();
    });
    await page.waitForChanges();
    expect(show).toHaveReceivedEventTimes(0);
    await expect(tooltip).not.toHaveAttribute('opened');
  });
  test('updates a description from server-rendered markup', async ({
    page,
  }) => {
    // SSR output already has the description that the tooltip set
    await page.setContent(`
      <scale-tooltip content="Details">
        <button aria-description="Details" data-scale-tooltip-description>
          More
        </button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    const tooltip = page.locator('scale-tooltip');
    await tooltip.evaluate((el) => el.setAttribute('content', 'Updated'));
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('Updated');

    await tooltip.evaluate(
      (el: HTMLScaleTooltipElement) => (el.disabled = true)
    );
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('');
    await expect(button).not.toHaveAttribute('aria-description');
    await expect(button).not.toHaveAttribute('data-scale-tooltip-description');
  });

  test('keeps an aria-description that the author set on the trigger', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button aria-description="Own">More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    const tooltip = page.locator('scale-tooltip');
    await tooltip.evaluate((el) => el.setAttribute('content', 'Updated'));
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('Own');
    await page.evaluate(() => {
      const host = document.querySelector('scale-tooltip');
      document.body.append(host.querySelector('button'));
      host.remove();
    });
    await expect(button).toHaveAttribute('aria-description', 'Own');
  });

  test('does not emit scale-show for a disabled tooltip', async ({ page }) => {
    await page.setContent(`
      <scale-tooltip content="Details" disabled>
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const show = await page.spyOnEvent('scale-show');
    await page.getByRole('button', { name: 'More' }).focus();
    await page.waitForChanges();
    expect(show).toHaveReceivedEventTimes(0);
    await expect(page.locator('scale-tooltip')).not.toHaveAttribute('opened');
  });

  test('describes a focusable control, not a hidden input, of a custom trigger', async ({
    page,
  }) => {
    await page.setContent('<div id="host"></div>');
    await page.waitForChanges();
    await page.evaluate(() => {
      customElements.define(
        'x-trigger',
        class extends HTMLElement {
          constructor() {
            super();
            this.attachShadow({ mode: 'open' }).innerHTML =
              '<input type="hidden"><button>Go</button>';
          }
        }
      );
      const tooltip = document.createElement('scale-tooltip');
      tooltip.setAttribute('content', 'Details');
      tooltip.innerHTML = '<x-trigger></x-trigger>';
      document.getElementById('host').append(tooltip);
    });
    await page.waitForChanges();
    await expect(
      page.getByRole('button', { name: 'Go' })
    ).toHaveAccessibleDescription('Details');
  });

  test('updates the description when the text of the slotted content changes', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip trigger="click">
        <button>More</button>
        <span slot="content">Old</span>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    await expect(button).toHaveAccessibleDescription('Old');
    await page
      .locator('span[slot="content"]')
      .evaluate((el) => (el.textContent = 'New'));
    await expect(button).toHaveAccessibleDescription('New');
  });

  test('keeps a description that the author set after the tooltip wrote its own', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tooltip content="Details">
        <button>More</button>
      </scale-tooltip>
    `);
    await page.waitForChanges();
    const button = page.getByRole('button', { name: 'More' });
    await expect(button).toHaveAccessibleDescription('Details');
    await button.evaluate((el) => el.setAttribute('aria-description', 'Own'));
    const tooltip = page.locator('scale-tooltip');
    await tooltip.evaluate((el) => el.setAttribute('content', 'Updated'));
    await page.waitForChanges();
    await expect(button).toHaveAccessibleDescription('Own');
    await page.evaluate(() => {
      const host = document.querySelector('scale-tooltip');
      document.body.append(host.querySelector('button'));
      host.remove();
    });
    await expect(button).toHaveAttribute('aria-description', 'Own');
  });
});
