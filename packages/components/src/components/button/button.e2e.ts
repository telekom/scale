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

test.describe('scale-button', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-button>Click me!</scale-button>');
    const element = page.locator('scale-button');
    await expect(element).toHaveClass(/hydrated/);
  });

  test('should set tabindex on its inner element', async ({ page }) => {
    await page.setContent(
      '<scale-button inner-tabindex="5">Click me!</scale-button>'
    );
    const button = page.locator('scale-button button');
    await expect(button).toHaveAttribute('tabindex', '5');
  });

  test('should allow submitting forms with the Enter key', async ({ page }) => {
    await page.setContent(`
      <form>
        <input type="text" name="a" />
        <input type="text" name="b" />
        <scale-button>Submit</scale-button>
      </form>
    `);
    const spy = await page.spyOnEvent('submit');
    await page.locator('input[name="a"]').press('Enter');
    await expect(spy).toHaveReceivedEvent();
  });

  test('should not submit forms with the Enter key when the submit button is disabled', async ({
    page,
  }) => {
    await page.setContent(`
      <form>
        <input type="text" name="a" />
        <input type="text" name="b" />
        <scale-button type="button">Cancel</scale-button>
        <scale-button type="submit" disabled>Submit</scale-button>
      </form>
    `);
    const spy = await page.spyOnEvent('submit');
    const input = page.locator('input[name="a"]');
    await input.press('Enter');
    expect(spy).toHaveReceivedEventTimes(0);

    await page
      .locator('scale-button[type="submit"]')
      .evaluate((button: HTMLScaleButtonElement) => {
        button.disabled = false;
      });
    await input.press('Enter');
    await expect(spy).toHaveReceivedEventTimes(1);
  });

  test('should follow the first submit button that is added after a button without submit', async ({
    page,
  }) => {
    await page.setContent(`
      <form>
        <input type="text" name="a" />
        <input type="text" name="b" />
        <scale-button type="button">Cancel</scale-button>
      </form>
    `);
    const spy = await page.spyOnEvent('submit');
    const input = page.locator('input[name="a"]');
    const submit = page.locator('scale-button[disabled]');
    await page.locator('form').evaluate((form) => {
      form.insertAdjacentHTML(
        'beforeend',
        '<scale-button disabled>Submit</scale-button>'
      );
    });
    await input.press('Enter');
    expect(spy).toHaveReceivedEventTimes(0);

    await submit.evaluate((button) => {
      button.insertAdjacentHTML('beforebegin', '<button>Save</button>');
    });
    await input.press('Enter');
    await expect(spy).toHaveReceivedEventTimes(1);
  });

  test('should find the first submit button of the form among native buttons', async ({
    page,
  }) => {
    await page.setContent(`
      <form id="other"></form>
      <form onsubmit="return false">
        <input type="text" name="a" />
        <input type="text" name="b" />
        <scale-button type="button">Cancel</scale-button>
      </form>
    `);
    const form = page.locator('form[onsubmit]');
    const disabled = '<scale-button disabled>Submit</scale-button>';
    const enabled = '<scale-button>Submit</scale-button>';
    const cases: [string, number][] = [
      [`<input type="submit" hidden />${disabled}`, 1],
      [`<input type="image" alt="Save" />${disabled}`, 1],
      [`<button form="other" disabled>Save</button>${enabled}`, 1],
      [`<fieldset disabled><button>Save</button></fieldset>${enabled}`, 0],
    ];
    for (const [buttons, submits] of cases) {
      await form.evaluate((element, html) => {
        element.querySelector('div')?.remove();
        element.insertAdjacentHTML('beforeend', `<div>${html}</div>`);
      }, buttons);
      const spy = await page.spyOnEvent('submit');
      await page.locator('input[name="a"]').press('Enter');
      await expect(spy).toHaveReceivedEventTimes(submits);
    }

    // Set after the render, `disabled="false"` stays on a button that is enabled
    await form.evaluate((element) => {
      element.querySelector('div').innerHTML =
        '<scale-button>Submit</scale-button>';
    });
    await form
      .locator('div scale-button.hydrated')
      .evaluate((element) => element.setAttribute('disabled', 'false'));
    const lastSpy = await page.spyOnEvent('submit');
    await page.locator('input[name="a"]').press('Enter');
    await expect(lastSpy).toHaveReceivedEventTimes(1);
  });
});
