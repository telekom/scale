import { expect } from '@playwright/test';
import { E2EPage, test } from '@stencil/playwright';

// Press each key and wait for Stencil to re-render after every press.
const pressKeys = async (page: E2EPage, keys: string[]) => {
  for (const key of keys) {
    await page.keyboard.press(key);
    await page.waitForChanges();
  }
};

const hydrated = /(^|\s)hydrated(\s|$)/;

test.describe('DropdownSelect', () => {
  test('should be able to change it`s value via keyboard nav', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-dropdown-select>
        <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
      </scale-dropdown-select>`);

    const selectEl = page.locator('scale-dropdown-select');
    const comboboxEl = page.locator('scale-dropdown-select [part="combobox"]');
    await expect(selectEl).toHaveClass(hydrated);

    await pressKeys(page, [
      'Tab',
      'Enter',
      'ArrowDown',
      'ArrowDown',
      'ArrowDown',
      'Enter',
    ]);

    await expect(comboboxEl).toHaveText('Cem');
    await expect(selectEl).toHaveAttribute('value', 'cem');
  });

  test('should be able to change it`s value via typing', async ({ page }) => {
    await page.setContent(`
      <scale-dropdown-select>
        <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
      </scale-dropdown-select>`);

    const selectEl = page.locator('scale-dropdown-select');
    const comboboxEl = page.locator('scale-dropdown-select [part="combobox"]');
    await expect(selectEl).toHaveClass(hydrated);

    await pressKeys(page, [
      'Tab',
      'Enter',
      'c',
      'e',
      'd',
      'r',
      'i',
      'c',
      'Enter',
    ]);

    await expect(comboboxEl).toHaveText('Cedric');
    await expect(selectEl).toHaveAttribute('value', 'cedric');
  });

  test.describe('when contains some disabled options', () => {
    test.beforeEach(async ({ page }) => {
      await page.setContent(`
        <scale-dropdown-select>
          <scale-dropdown-select-item value="adam">Adam</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cedrik" disabled>Cedrik</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cedric" disabled>Cedric</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
          <scale-dropdown-select-item value="chris">Chris</scale-dropdown-select-item>
          <scale-dropdown-select-item value="christian">Christian</scale-dropdown-select-item>
          <scale-dropdown-select-item value="christiano">Christiano</scale-dropdown-select-item>
        </scale-dropdown-select>`);
      await expect(page.locator('scale-dropdown-select')).toHaveClass(hydrated);
    });

    test('should skip disabled options when navigating with keyboard', async ({
      page,
    }) => {
      await pressKeys(page, [
        'Tab',
        'Enter',
        'ArrowDown',
        'ArrowDown',
        'Enter',
      ]);

      // should skip Cedrik and Cedric
      await expect(
        page.locator('scale-dropdown-select [part="combobox"]')
      ).toHaveText('Cem');
      await expect(page.locator('scale-dropdown-select')).toHaveAttribute(
        'value',
        'cem'
      );
    });

    test('should skip disabled options when typing', async ({ page }) => {
      await pressKeys(page, ['Tab', 'Enter', 'c', 'e', 'Enter']);

      await expect(
        page.locator('scale-dropdown-select [part="combobox"]')
      ).toHaveText('Cem');
      await expect(page.locator('scale-dropdown-select')).toHaveAttribute(
        'value',
        'cem'
      );
    });
  });

  test('aria-activedescendant should point to the active option for any value', async ({
    page,
  }) => {
    // Values that are not valid ids: empty, with spaces, and one equal to
    // the id of the combobox itself.
    await page.setContent(`
      <scale-dropdown-select label="City">
        <scale-dropdown-select-item value="">Please select</scale-dropdown-select-item>
        <scale-dropdown-select-item value="new york">New York</scale-dropdown-select-item>
        <scale-dropdown-select-item value="combobox">Combobox</scale-dropdown-select-item>
      </scale-dropdown-select>`);
    await expect(page.locator('scale-dropdown-select')).toHaveClass(hydrated);

    const readActive = () =>
      page.evaluate(() => {
        const root = document.querySelector('scale-dropdown-select').shadowRoot;
        const combobox = root.querySelector('[part="combobox"]');
        const id = combobox.getAttribute('aria-activedescendant');
        const matches = root.querySelectorAll(`[id="${id}"]`);
        return {
          id,
          matches: matches.length,
          role: matches[0]?.getAttribute('role'),
          text: matches[0]?.textContent.trim(),
        };
      });

    await pressKeys(page, ['Tab', 'Enter', 'Home']);
    const first = await readActive();
    expect(first.id).toMatch(/^\S+$/);
    expect(first).toMatchObject({
      matches: 1,
      role: 'option',
      text: 'Please select',
    });

    await pressKeys(page, ['ArrowDown']);
    const second = await readActive();
    expect(second.id).toMatch(/^\S+$/);
    expect(second).toMatchObject({ matches: 1, role: 'option' });

    await pressKeys(page, ['ArrowDown']);
    const third = await readActive();
    expect(third).toMatchObject({ matches: 1, role: 'option' });
  });

  test('should keep the helper text id stable between renders', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-dropdown-select label="Name" helper-text="Some help">
        <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
      </scale-dropdown-select>`);
    await expect(page.locator('scale-dropdown-select')).toHaveClass(hydrated);
    const combobox = page.locator('scale-dropdown-select [part="combobox"]');
    const before = await combobox.getAttribute('aria-describedby');

    // Open the list and move the active option: each step renders again.
    await pressKeys(page, ['Tab', 'Enter', 'ArrowDown']);

    await expect(combobox).toHaveAttribute('aria-describedby', before);
    await expect(
      page.locator('scale-dropdown-select scale-helper-text')
    ).toHaveAttribute('id', before);
  });

  test('should not submit "undefined" in a form', async ({ page }) => {
    await page.setContent(`
      <form>
        <scale-dropdown-select name="city">
          <scale-dropdown-select-item value="bonn">Bonn</scale-dropdown-select-item>
        </scale-dropdown-select>
        <scale-dropdown-select>
          <scale-dropdown-select-item value="koeln">Koeln</scale-dropdown-select-item>
        </scale-dropdown-select>
      </form>`);
    await expect(page.locator('scale-dropdown-select').first()).toHaveClass(
      hydrated
    );

    const entries = await page.evaluate(() =>
      Array.from(new FormData(document.querySelector('form')).entries())
    );
    // No value selected yet: the named field is empty, the unnamed one is not sent.
    expect(entries).toEqual([['city', '']]);
    await expect(
      page.locator('scale-dropdown-select input[type="hidden"]').nth(1)
    ).not.toHaveAttribute('id', 'undefined');
  });

  test('should keep the form field name in sync with the name prop', async ({
    page,
  }) => {
    await page.setContent(`
      <form>
        <scale-dropdown-select value="bonn">
          <scale-dropdown-select-item value="bonn">Bonn</scale-dropdown-select-item>
        </scale-dropdown-select>
      </form>`);
    const select = page.locator('scale-dropdown-select');
    await expect(select).toHaveClass(hydrated);
    const entries = () =>
      page.evaluate(() =>
        Array.from(new FormData(document.querySelector('form')).entries())
      );

    expect(await entries()).toEqual([]);

    await select.evaluate((el: any) => (el.name = 'city'));
    await page.waitForChanges();
    expect(await entries()).toEqual([['city', 'bonn']]);

    await select.evaluate((el: any) => (el.name = 'town'));
    await page.waitForChanges();
    expect(await entries()).toEqual([['town', 'bonn']]);

    await select.evaluate((el: any) => (el.name = undefined));
    await page.waitForChanges();
    expect(await entries()).toEqual([]);
  });

  test.describe('when ALL options are disabled', () => {
    test.beforeEach(async ({ page }) => {
      await page.setContent(`
        <scale-dropdown-select value="default">
          <scale-dropdown-select-item disabled value="adam">Adam</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="cedrik">Cedrik</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="cedric">Cedric</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="cem">Cem</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="chris">Chris</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="christian">Christian</scale-dropdown-select-item>
          <scale-dropdown-select-item disabled value="christiano">Christiano</scale-dropdown-select-item>
        </scale-dropdown-select>`);
      await expect(page.locator('scale-dropdown-select')).toHaveClass(hydrated);
    });

    test('should not be able to select any option', async ({ page }) => {
      await pressKeys(page, [
        'Tab',
        'Enter',
        'ArrowDown',
        'ArrowDown',
        'ArrowDown',
        'ArrowUp',
        'ArrowUp',
        'ArrowDown',
        'Enter',
      ]);

      await expect(
        page.locator('scale-dropdown-select [part="combobox"]')
      ).toHaveText('');
      await expect(page.locator('scale-dropdown-select')).toHaveAttribute(
        'value',
        'default'
      );
    });

    test('should not be able to select any option by typing', async ({
      page,
    }) => {
      await pressKeys(page, ['Tab', 'Enter', 'c', 'e', 'd', 'Enter']);

      await expect(
        page.locator('scale-dropdown-select [part="combobox"]')
      ).toHaveText('');
      await expect(page.locator('scale-dropdown-select')).toHaveAttribute(
        'value',
        'default'
      );
    });
  });
});
