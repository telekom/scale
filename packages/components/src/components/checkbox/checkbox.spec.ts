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

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, type RenderResult } from '@stencil/vitest';
import './checkbox';

describe('Checkbox', () => {
  let page: RenderResult<any>;

  beforeEach(async () => {
    page = await render<any>(`<scale-checkbox></scale-checkbox>`);
  });

  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot', async () => {
    const specPage = await render<any>(
      `<scale-checkbox helper-text="helpertext"></scale-checkbox>`
    );
    expect(specPage.root).toMatchSnapshot();
  });

  it('should reflect attributes', async () => {
    page = await render<any>(`
        <scale-checkbox
          name="testname"
          label="testlabel"
          checked
          disabled
          invalid="true"
          value="testvalue">
        </scale-checkbox>`);
    await page.waitForChanges();
    expect(page.instance.name).toBe('testname');
    expect(page.instance.label).toBe('testlabel');
    expect(page.instance.disabled).toBe(true);
    expect(page.instance.checked).toBe(true);
    expect(page.instance.invalid).toBe(true);
    expect(page.instance.value).toBe('testvalue');
  });

  it('should use the native checkbox default value', async () => {
    page = await render<any>(`
        <form>
          <scale-checkbox checked name="scale-checkbox"></scale-checkbox>
        </form>`);
    await page.waitForChanges();

    const input = document.querySelector('input');

    expect(input.value).toBe('on');
  });

  it('should emit on change', async () => {
    const changeSpy = vi.fn();
    const element = page.root.querySelector('input');
    document.addEventListener('scale-change', changeSpy);
    element.dispatchEvent(new Event('change'));
    await page.waitForChanges();
    expect(changeSpy).toHaveBeenCalled();
  });

  it('should handle inputId with undefined value', async () => {
    page = await render<any>(`
        <scale-checkbox
         input-id
         >
        </scale-checkbox>`);
    expect(page.instance.inputId).toContain('input-checkbox');
  });
});
