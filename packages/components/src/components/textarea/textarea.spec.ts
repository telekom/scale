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
import type { Textarea } from './textarea';
import './textarea';
describe('Textarea', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(`<scale-textarea></scale-textarea>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot -> helpertext', async () => {
    const page = await render<any>(`
        <scale-textarea
          invalid="true"
          helper-text="helpertext"
          >
        </scale-textarea>`);
    expect(page.root).toMatchSnapshot();
  });
  it('should match snapshot -> counter', async () => {
    const page = await render<any>(`
        <scale-textarea
          counter="true"
          >
        </scale-textarea>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot -> hide-label-visually', async () => {
    const page = await render<any>(`
        <scale-textarea
          label="My Label"
          hide-label-visually="true"
          >
        </scale-textarea>`);
    expect(page.root).toMatchSnapshot();
  });

  describe('classes', () => {
    it('should handle getCssClassMap()', () => {
      const element = document.createElement(
        'scale-textarea'
      ) as unknown as Textarea;
      expect(element.getCssClassMap()).toContain('textarea');

      element.hasFocus = true;
      expect(element.getCssClassMap()).toContain('textarea--has-focus');

      element.resize = 'vertical';
      expect(element.getCssClassMap()).toContain('textarea--resize-vertical');

      element.disabled = true;
      expect(element.getCssClassMap()).toContain('textarea--disabled');

      element.transparent = true;
      expect(element.getCssClassMap()).toContain('textarea--transparent');

      element.invalid = true;
      expect(element.getCssClassMap()).toContain('textarea--status-error');

      element.value = 'value';
      expect(element.getCssClassMap()).toContain('animated');

      element.hideLabelVisually = true;
      expect(element.getCssClassMap()).toContain('textarea--hide-label');
    });
  });
  describe('props', () => {
    it('check default props', async () => {
      const page = await render<any>(`<scale-textarea></scale-textarea>`);
      expect(page.instance.name).toBe('');
      expect(page.instance.label).toBe('');
      expect(page.instance.helperText).toBe('');
      expect(page.instance.invalid).toBe(false);
      expect(page.instance.placeholder).toBe('');
      expect(page.instance.value).toBe('');
      expect(page.instance.hideLabelVisually).toBeUndefined();
    });

    it('check props being set', async () => {
      const page = await render<any>(`<scale-textarea></scale-textarea>`);
      page.root.name = 'name';
      page.root.label = 'label';
      page.root.rows = 5;
      page.root.cols = 3;
      page.root.maxLength = 100;
      page.root.minLength = 1;
      page.root.placeholder = 'placeholder';
      page.root.required = true;
      page.root.counter = true;
      page.root.resize = 'vertical';
      page.root.disabled = 'true';
      page.root.transparent = 'true';
      page.root.value = 'value';
      page.root.inputId = 'inputId';
      page.root.styles = 'background : red';
      page.root.hideLabelVisually = true;
      await page.waitForChanges();
      expect(page.instance.name).toBe('name');
      expect(page.instance.label).toBe('label');
      expect(page.instance.rows).toBe(5);
      expect(page.instance.cols).toBe(3);
      expect(page.instance.maxLength).toBe(100);
      expect(page.instance.minLength).toBe(1);
      expect(page.instance.placeholder).toBe('placeholder');
      expect(page.instance.required).toBe(true);
      expect(page.instance.counter).toBe(true);
      expect(page.instance.resize).toBe('vertical');
      expect(page.instance.disabled).toBe(true);
      expect(page.instance.value).toBe('value');
      expect(page.instance.transparent).toBe(true);
      expect(page.instance.inputId).toBe('inputId');
      expect(page.instance.styles).toBe('background : red');
      expect(page.instance.hideLabelVisually).toBe(true);
    });
  });
  describe('functions', () => {
    it('handleFocus() sets focus to true', () => {
      const element = document.createElement(
        'scale-textarea'
      ) as unknown as Textarea;
      element.handleFocus();
      expect(element.hasFocus).toBe(true);
    });

    it('handleBlur() sets focus to false', () => {
      const element = document.createElement(
        'scale-textarea'
      ) as unknown as Textarea;
      element.hasFocus = true;
      element.handleBlur();
      expect(element.hasFocus).toBe(false);
    });
  });
  describe('events', () => {
    let page;
    beforeEach(async () => {
      page = await render<any>(`<scale-textarea></scale-textarea>`);
    });

    it('onKeyDown', async () => {
      const mock = vi.fn();
      page.root.addEventListener('scale-keydown', mock);
      const target = page.root.querySelector('.textarea__control');
      await page.waitForChanges();
      await target.dispatchEvent(new KeyboardEvent('keydown'));
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });

    it('onBlur', async () => {
      const mock = vi.fn();
      page.root.addEventListener('scale-blur', mock);
      const target = page.root.querySelector('.textarea__control');
      await page.waitForChanges();
      target.dispatchEvent(new Event('blur'));
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });

    it('onFocus', async () => {
      const mock = vi.fn();
      page.root.addEventListener('scale-focus', mock);
      const target = page.root.querySelector('.textarea__control');
      await page.waitForChanges();
      target.dispatchEvent(new Event('focus'));
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });

    it('onInput', async () => {
      const mock = vi.fn();
      page.root.addEventListener('scale-input', mock);
      const target = page.root.querySelector('.textarea__control');
      await page.waitForChanges();
      target.dispatchEvent(new Event('input'));
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });

    it('onChange', async () => {
      const mock = vi.fn();
      // The Jest version also put a vi.fn() on the host element as `emitChange` and
      // checked that it was not called. That mock was a separate object from the
      // instance, so nothing could call it. Now host and instance are one object and
      // the mock would replace the real emitter, so the check is dropped.
      page.root.addEventListener('scale-change', mock);
      const target = page.root.querySelector('.textarea__control');
      await page.waitForChanges();
      target.dispatchEvent(new Event('change'));
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });
  });
  describe('branches', () => {
    let page;
    beforeEach(async () => {
      page = await render<any>(`<scale-textarea></scale-textarea>`);
    });
    it('...', async () => {
      const mock = vi.fn();
      page.root.addEventListener('scale-change', mock);
      page.root.value = null;
      await page.waitForChanges();
      page.instance.emitChange();
      await page.waitForChanges();
      expect(mock).toHaveBeenCalled();
    });
  });
});
