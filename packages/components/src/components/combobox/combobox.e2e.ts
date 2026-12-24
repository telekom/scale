/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2026 contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

const withOptions = (options: string, attributes = '') => `
  <scale-combobox ${attributes}></scale-combobox>
  <script>
    const combobox = document.querySelector('scale-combobox');
    combobox.options = ${options};
  </script>
`;

test.describe('scale-combobox', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-combobox/>');
    const element = page.locator('scale-combobox');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('displays label when provided', async ({ page }) => {
    await page.setContent(
      '<scale-combobox label="Select framework"></scale-combobox>'
    );
    const label = page.locator('scale-combobox .combobox-label');
    await expect(label).toHaveText('Select framework');
  });

  test('displays placeholder text in input', async ({ page }) => {
    await page.setContent(
      '<scale-combobox placeholder="Type or select..."></scale-combobox>'
    );
    const input = page.locator('scale-combobox .combobox-input');
    await expect(input).toHaveAttribute('placeholder', 'Type or select...');
  });

  test('opens dropdown on input focus', async ({ page }) => {
    await page.setContent(withOptions("['React', 'Vue', 'Angular']"));
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    const listbox = page.locator('scale-combobox .combobox-listbox');
    await expect(listbox).toHaveCount(1);
  });

  test('filters options based on input value', async ({ page }) => {
    await page.setContent(withOptions("['React', 'Vue', 'Angular']"));
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    await input.pressSequentially('Re');
    await page.waitForChanges();
    const options = page.locator('scale-combobox .combobox-option');
    // Should only show React
    await expect(options).toHaveCount(1);
    await expect(options.first()).toHaveText('React');
  });

  test('selects option on click', async ({ page }) => {
    await page.setContent(withOptions("['React', 'Vue', 'Angular']"));
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    const option = page.locator('scale-combobox .combobox-option').first();
    await option.click();
    await expect(input).not.toHaveValue('');
  });

  test('shows disabled state', async ({ page }) => {
    await page.setContent(
      '<scale-combobox disabled label="Disabled field"></scale-combobox>'
    );
    const input = page.locator('scale-combobox .combobox-input');
    await expect(input).toHaveAttribute('disabled', /.*/);
  });

  test('shows invalid state styling', async ({ page }) => {
    await page.setContent(
      '<scale-combobox invalid label="Invalid field"></scale-combobox>'
    );
    const container = page.locator('scale-combobox .combobox-container');
    await expect(container).toHaveAttribute('class', /combobox-invalid/);
  });

  test('displays helper text', async ({ page }) => {
    await page.setContent(
      '<scale-combobox helper-text="Please select an option"></scale-combobox>'
    );
    const helperText = page.locator('scale-combobox scale-helper-text');
    await expect(helperText).toHaveCount(1);
    await expect(helperText).toHaveJSProperty(
      'helperText',
      'Please select an option'
    );
  });

  test('emits scaleChange event on selection', async ({ page }) => {
    await page.setContent(withOptions("['React', 'Vue']"));
    const scaleChangeEvent = await page.spyOnEvent('scale-change');
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    const option = page.locator('scale-combobox .combobox-option').first();
    await option.click();
    await expect(scaleChangeEvent).toHaveReceivedEvent();
  });

  test('closes dropdown on escape key', async ({ page }) => {
    await page.setContent(withOptions("['React', 'Vue', 'Angular']"));
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    await input.press('Escape');
    const listbox = page.locator('scale-combobox .combobox-listbox');
    await expect(listbox).toHaveCount(0);
  });

  test('respects allow-custom prop', async ({ page }) => {
    await page.setContent(
      withOptions("['React', 'Vue']", 'allow-custom="true"')
    );
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    await input.pressSequentially('Custom Value');
    await expect(input).toHaveValue(/Custom Value/);
  });

  test('respects allow-custom prop set to false', async ({ page }) => {
    await page.setContent(
      withOptions("['React', 'Vue']", 'allow-custom="false"')
    );
    // The component emits `scale-change` (the Jest version spied on `scaleChange`,
    // which is never emitted, so the check could not fail).
    const scaleChangeEvent = await page.spyOnEvent('scale-change');
    const combobox = page.locator('scale-combobox');
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();

    // Type a custom value that's not in the options
    await input.pressSequentially('Custom Value');
    await expect(input).toHaveValue('Custom Value');

    // Press Enter - should NOT accept the custom value
    await input.press('Enter');

    // The value stays empty. This also waits for a page round trip, so a
    // scale-change event from the Enter key would be recorded by now.
    await expect(combobox).toHaveJSProperty('value', '');

    // Verify no scale-change event was emitted
    await expect(scaleChangeEvent).not.toHaveReceivedEvent();
  });

  test.describe('on blur with allow-custom="false"', () => {
    const setup = async (page, attributes = '') => {
      await page.setContent(`
        ${withOptions("['React', 'Vue']", attributes)}
        <button id="outside">outside</button>`);
      const combobox = page.locator('scale-combobox');
      await expect(combobox).toHaveClass(/(^|\s)hydrated(\s|$)/);
      return {
        combobox,
        input: page.locator('scale-combobox .combobox-input'),
        scaleChange: await page.spyOnEvent('scale-change'),
      };
    };

    test('restores the selected value when the text is not an option', async ({
      page,
    }) => {
      const { combobox, input, scaleChange } = await setup(page, 'value="Vue"');
      await input.focus();
      await input.fill('Custom Value');
      await page.locator('#outside').focus();

      await expect(input).toHaveValue('Vue');
      await expect(combobox).toHaveJSProperty('value', 'Vue');
      await expect(scaleChange).not.toHaveReceivedEvent();
    });

    test('selects the option when the text matches one', async ({ page }) => {
      const { combobox, input, scaleChange } = await setup(page);
      await input.focus();
      await input.fill('react');
      await page.locator('#outside').focus();

      await expect(input).toHaveValue('React');
      await expect(combobox).toHaveJSProperty('value', 'React');
      await expect(scaleChange).toHaveReceivedEventTimes(1);
      await expect(scaleChange).toHaveReceivedEventDetail({ value: 'React' });
    });

    test('keeps text typed after a quick refocus', async ({ page }) => {
      const { combobox, input } = await setup(page, 'value="Vue"');
      await input.focus();
      // blur and focus again before the delayed blur handling (100 ms) runs
      await input.evaluate((el: HTMLInputElement) => {
        el.blur();
        el.focus();
      });
      await input.press('End');
      await input.pressSequentially('xx');
      await page.waitForTimeout(300);

      await expect(input).toBeFocused();
      await expect(input).toHaveValue('Vuexx');
      await expect(combobox).toHaveJSProperty('value', 'Vue');
    });

    test('only the latest blur commits the text', async ({ page }) => {
      const { combobox, input } = await setup(page, 'value="Vue"');
      await input.focus();
      await input.fill('react');

      // blur and focus again, then blur a second time: the first blur must not
      // commit before the delay of the second blur has passed (100 ms each)
      const result = await input.evaluate(
        (el: HTMLInputElement) =>
          new Promise<{ early: string; late: string }>((resolve) => {
            const host = el.getRootNode()['host'] as any;
            el.blur();
            el.focus();
            setTimeout(() => el.blur(), 80);
            let early: string;
            setTimeout(() => (early = host.value), 140);
            setTimeout(() => resolve({ early, late: host.value }), 400);
          })
      );

      expect(result.early).toBe('Vue');
      expect(result.late).toBe('React');
      await expect(combobox).toHaveJSProperty('value', 'React');
    });

    test('keeps a keyboard selection after blur', async ({ page }) => {
      const { combobox, input, scaleChange } = await setup(page);
      await input.focus();
      await input.press('ArrowDown');
      await input.press('Enter');
      await page.locator('#outside').focus();
      await page.waitForTimeout(300);

      await expect(input).toHaveValue('React');
      await expect(combobox).toHaveJSProperty('value', 'React');
      await expect(scaleChange).toHaveReceivedEventTimes(1);
    });

    test('clears the value when the text is removed', async ({ page }) => {
      const { combobox, input, scaleChange } = await setup(page, 'value="Vue"');
      await input.focus();
      await input.fill('');
      await page.locator('#outside').focus();

      await expect(combobox).toHaveJSProperty('value', '');
      await expect(input).toHaveValue('');
      await expect(scaleChange).toHaveReceivedEventDetail({ value: '' });
    });
  });

  test('respects custom filter function', async ({ page }) => {
    await page.setContent(`
      <scale-combobox></scale-combobox>
      <script>
        const combobox = document.querySelector('scale-combobox');
        combobox.options = ['test', 'estt', 'stte'];
        combobox.filterFunction = (option, query) =>
          option.toLowerCase().startsWith(query.toLowerCase());
      </script>
    `);
    const input = page.locator('scale-combobox .combobox-input');
    await input.focus();
    await input.pressSequentially('st');
    await page.waitForChanges();
    const options = page.locator('scale-combobox .combobox-option');
    // Should only show stte due to custom filter function
    await expect(options).toHaveCount(1);
    await expect(options.first()).toHaveText('stte');
  });

  test('adds required attribute to input when required prop is set', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-combobox required label="Required field"></scale-combobox>'
    );
    const input = page.locator('scale-combobox .combobox-input');
    await expect(input).toHaveAttribute('required', /.*/);
  });
});
