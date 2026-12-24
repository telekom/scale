/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2026 Umut Alisoglu
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('scale-date-picker', () => {
  test('keeps a visually hidden label as the accessible name', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-date-picker label="Start date" hide-label-visually></scale-date-picker>'
    );
    const input = page.locator('scale-date-picker .duet-date__input');
    await expect(input).toBeAttached();
    await expect(input).toHaveAccessibleName('Start date');

    const label = page.locator('scale-date-picker .date-picker__label');
    const size = await label.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    expect(size.width).toBeLessThanOrEqual(1);
    expect(size.height).toBeLessThanOrEqual(1);

    await input.focus();
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Start date');

    await page
      .locator('scale-date-picker')
      .evaluate((el: any) => (el.hideLabelVisually = false));
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Start date');
    expect(
      await label.evaluate((el) => el.getBoundingClientRect().height)
    ).toBeGreaterThan(1);
  });

  test('updates aria-invalid and aria-describedby after load', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-date-picker label="Start date"></scale-date-picker>'
    );
    const host = page.locator('scale-date-picker');
    const input = page.locator('scale-date-picker .duet-date__input');
    await expect(input).toBeAttached();
    await expect(input).not.toHaveAttribute('aria-invalid', /.*/);

    await host.evaluate((el: any) => {
      el.invalid = true;
      el.helperText = 'Use the format YYYY-MM-DD';
    });
    await page.waitForChanges();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription(
      'Use the format YYYY-MM-DD'
    );

    await host.evaluate((el: any) => {
      el.invalid = false;
      el.helperText = '';
    });
    await page.waitForChanges();
    await expect(input).not.toHaveAttribute('aria-invalid', /.*/);
    await expect(input).not.toHaveAttribute('aria-describedby', /.*/);
  });

  test('describes the input with the helper text', async ({ page }) => {
    await page.setContent(
      '<scale-date-picker label="Start date" helper-text="Pick a weekday"></scale-date-picker>'
    );
    const input = page.locator('scale-date-picker .duet-date__input');
    await expect(input).toHaveAccessibleDescription('Pick a weekday');
  });

  test('adds the "today" text to the current day only once', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-date-picker label="Start date"></scale-date-picker>'
    );
    const host = page.locator('scale-date-picker');
    const todayButton = page.locator(
      'scale-date-picker .duet-date__day.is-today'
    );
    await expect(todayButton).toHaveAttribute('aria-label', /, today$/);

    for (const today of ['now', 'now']) {
      await host.evaluate((el: any, todayText) => {
        el.localization = {
          buttonLabel: 'Choose date',
          placeholder: 'YYYY-MM-DD',
          selectedDateMessage: 'Selected date is',
          prevMonthLabel: 'Previous month',
          nextMonthLabel: 'Next month',
          monthSelectLabel: 'Month',
          yearSelectLabel: 'Year',
          closeLabel: 'Close window',
          calendarHeading: 'Choose a date',
          dayNames: [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ],
          monthNames: [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
          ],
          monthNamesShort: [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
          ],
          locale: 'en-GB',
          today: todayText,
        };
      }, today);
      await page.waitForChanges();
    }
    const label = await todayButton.getAttribute('aria-label');
    expect(label).toMatch(/, now$/);
    expect(label).not.toContain('today');
    expect(label.match(/now/g)).toHaveLength(1);
  });

  test('keeps the "today" text on the current day after a month change', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-date-picker label="Start date"></scale-date-picker>'
    );
    const days = page.locator('scale-date-picker .duet-date__day');
    await expect(
      page.locator('scale-date-picker .duet-date__day.is-today')
    ).toHaveCount(1);

    await page
      .locator('scale-date-picker .duet-date__next')
      .evaluate((el: HTMLButtonElement) => el.click());
    await page.waitForChanges();

    const labels = await days.evaluateAll((buttons) =>
      buttons.map((b) => ({
        today: b.classList.contains('is-today'),
        label: b.getAttribute('aria-label'),
        day: b.querySelector('span[aria-hidden="true"]').textContent,
      }))
    );
    // e.g. "24 December 2026" or "24 December 2026, today"
    for (const { today, label, day } of labels) {
      expect(label.startsWith(`${day} `)).toBe(true);
      expect(label.endsWith(', today')).toBe(today);
    }
  });

  test('keeps day labels and the value listener after it is moved', async ({
    page,
  }) => {
    await page.setContent(
      '<div id="a"><scale-date-picker label="Start date"></scale-date-picker></div><div id="b"></div>'
    );
    const host = page.locator('scale-date-picker');
    const input = page.locator('scale-date-picker .duet-date__input');
    await expect(input).toBeAttached();
    await expect(
      page.locator('scale-date-picker .duet-date__day.is-today')
    ).toHaveCount(1);

    await page.evaluate(() => {
      const el = document.querySelector('scale-date-picker');
      el.remove();
      document.querySelector('#b').append(el);
    });
    await page.waitForChanges();

    await page
      .locator('scale-date-picker .duet-date__next')
      .evaluate((el: HTMLButtonElement) => el.click());
    await page.waitForChanges();

    const labels = await page
      .locator('scale-date-picker .duet-date__day')
      .evaluateAll((buttons) =>
        buttons.map((b) => ({
          label: b.getAttribute('aria-label'),
          text: b.querySelector('.duet-date__vhidden').textContent,
        }))
      );
    for (const { label, text } of labels) {
      expect(label.startsWith(text)).toBe(true);
    }

    // "1" is not a full date, so only the keyup listener sets hasValue
    await input.focus();
    await input.press('1');
    await page.waitForChanges();
    await expect(host.locator('.scale-date-picker')).toHaveClass(/animated/);
  });
});
