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
