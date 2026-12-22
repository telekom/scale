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
import { render } from '@stencil/vitest';
import type { TextField } from './text-field';
import './text-field';

describe('TextField', () => {
  let page;
  const TEST_VALUE = 'Test Value';
  beforeEach(async () => {
    page = await render<any>(
      `<scale-text-field label="test"></scale-text-field>`
    );
  });

  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });

  it('should reflect attributes/props being set', async () => {
    const specPage = await render<any>(`<scale-text-field
                 type ="email"
                 input-mode-type="email"
                 name ="name"
                 label ="label"
                 max-length="2"
                 min-length="1"
                 invalid="true"
                 placeholder ="placeholder"
                 disabled ="true"
                 required ="true"
                 counter ="true" 
                 value ="value"
                 input-id ="input-text-field1"
                 transparent ="true"
                 styles ="styles"
                 list="datalist"
              ></scale-text-field>`);

    expect(specPage.instance.type).toBe('email');
    expect(specPage.instance.inputModeType).toBe('email');
    expect(specPage.instance.name).toBe('name');
    expect(specPage.instance.label).toBe('label');
    expect(specPage.instance.maxLength).toBe(2);
    expect(specPage.instance.minLength).toBe(1);
    expect(specPage.instance.invalid).toBe(true);
    expect(specPage.instance.placeholder).toBe('placeholder');
    expect(specPage.instance.disabled).toBe(true);
    expect(specPage.instance.required).toBe(true);
    expect(specPage.instance.counter).toBe(true);
    expect(specPage.instance.value).toBe('value');
    expect(specPage.instance.transparent).toBe(true);
    expect(specPage.instance.styles).toBe('styles');
    expect(specPage.instance.inputId).toBe('input-text-field1');
    expect(specPage.instance.hasFocus).toBe(false);
    expect(specPage.instance.list).toBe('datalist');
  });

  it('should handle focus with right hasFocus state', async () => {
    const textField = document.createElement(
      'scale-text-field'
    ) as unknown as TextField;
    textField.hasFocus = false;
    textField.handleFocus();
    expect(textField.hasFocus).toBeTruthy();
  });

  it('should handle blur with right hasFocus state', async () => {
    const textField = document.createElement(
      'scale-text-field'
    ) as unknown as TextField;
    textField.hasFocus = true;
    textField.handleBlur();
    expect(textField.hasFocus).toBeFalsy();
  });

  it('should handle helperText prop', async () => {
    page.root.helperText = 'help';
    await page.waitForChanges();
    expect(page.instance.helperText).toBe('help');
  });

  it('should handle maxLength prop', async () => {
    page.root.maxLength = 15;
    await page.waitForChanges();
    expect(page.instance.maxLength).toBe(15);
  });

  it('should handle minLength prop', async () => {
    page.root.minLength = 5;
    await page.waitForChanges();
    expect(page.instance.minLength).toBe(5);
  });

  it('should emit on input', async () => {
    const inputSpy = vi.fn();
    document.addEventListener('scale-input', inputSpy);
    const inputField = document.querySelector('input');
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('input'));
    await page.waitForChanges();
    expect(inputSpy).toHaveBeenCalled();
  });
  it('should react on change event', async () => {
    // const changeSpy = vi.fn();
    // document.addEventListener('scale-change', changeSpy);
    const inputField = document.querySelector('input');
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('change'));
    await page.waitForChanges();
    expect(page.instance.value).toBe('Test Value');
    inputField.value = '';
    await inputField.dispatchEvent(new Event('change'));
    await page.waitForChanges();
    expect(page.instance.value).toBe('');
    // expect(changeSpy).toHaveBeenCalled();
  });
  it('should emit on change', async () => {
    const emitSpy = vi.fn();
    document.addEventListener('scale-change', emitSpy);
    page.instance.emitChange();
    await page.waitForChanges();
    expect(emitSpy).toHaveBeenCalled();
  });
  it('should emit on focus', async () => {
    const focusSpy = vi.fn();
    document.addEventListener('scale-focus', focusSpy);
    const inputField = document.querySelector('input');
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('focus'));
    await page.waitForChanges();
    expect(focusSpy).toHaveBeenCalled();
  });
  it('should emit on blur', async () => {
    const blurSpy = vi.fn();
    document.addEventListener('scale-blur', blurSpy);
    const inputField = document.querySelector('input');
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('blur'));
    await page.waitForChanges();
    expect(blurSpy).toHaveBeenCalled();
  });
  it('should emit on keydown', async () => {
    const keyDownSpy = vi.fn();
    document.addEventListener('scale-keydown', keyDownSpy);
    const inputField = document.querySelector('input');
    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('keydown'));
    await page.waitForChanges();
    expect(keyDownSpy).toHaveBeenCalled();
  });

  it('should handle css classes', () => {
    const element = document.createElement(
      'scale-text-field'
    ) as unknown as TextField;

    element.type = 'email';
    expect(element.getCssClassMap()).toContain('text-field--type-email');

    element.hasFocus = true;
    expect(element.getCssClassMap()).toContain('text-field--has-focus');

    element.disabled = true;
    expect(element.getCssClassMap()).toContain('text-field--disabled');

    element.transparent = true;
    expect(element.getCssClassMap()).toContain('text-field--transparent');

    element.variant = 'danger';
    expect(element.getCssClassMap()).toContain('text-field--variant-danger');

    element.variant = 'success';
    expect(element.getCssClassMap()).toContain('text-field--variant-success');

    element.variant = 'warning';
    expect(element.getCssClassMap()).toContain('text-field--variant-warning');
  });

  it('should handle hasFocus right', () => {
    const element = document.createElement(
      'scale-text-field'
    ) as unknown as TextField;
    element.handleFocus();
    expect(element.hasFocus).toBeTruthy();
    element.handleBlur();
    expect(element.hasFocus).toBeFalsy();
  });

  it('should emit Onchange only once', async () => {
    const controlledInputPage = await render<any>(
      `<scale-text-field controlled></scale-text-field>`
    );
    const inputSpy = vi.fn();
    document.addEventListener('scale-change', inputSpy);

    const inputField = document.querySelector('input');

    inputField.value = TEST_VALUE;
    await inputField.dispatchEvent(new Event('input'));
    await controlledInputPage.waitForChanges();
    expect(inputSpy).toHaveBeenCalledTimes(1);
  });
});
