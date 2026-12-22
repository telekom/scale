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

import { describe, it, expect, vi } from 'vitest';
import { render, type RenderResult } from '@stencil/vitest';
import './slider';

async function simulateKeyboardEvent(
  page: RenderResult<any>,
  strEvent: string,
  querySelectorString: string,
  key: string
) {
  const event = new KeyboardEvent(strEvent, {
    view: window,
    bubbles: true,
    cancelable: true,
    key,
  });
  const element = page.root.shadowRoot.querySelector(querySelectorString);
  !element.dispatchEvent(event); // tslint:disable-line
}

async function simulateMouseEvent(
  page: RenderResult<any>,
  strEvent: string,
  querySelectorString: string
) {
  const event = new MouseEvent(strEvent, {
    view: window,
    bubbles: true,
    cancelable: true,
  });
  const element = page.root.shadowRoot.querySelector(querySelectorString);
  !element.dispatchEvent(event); // tslint:disable-line
}

describe('Slider', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(`<scale-slider>Label</scale-slider>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot', async () => {
    const page = await render<any>(
      `<scale-slider value="10">Label</scale-slider>`
    );
    expect(page.root).toMatchSnapshot();
  });

  describe('props', () => {
    it('check default props', async () => {
      const page = await render<any>(`<scale-slider></scale-slider>`);
      expect(page.instance.min).toBe(0);
      expect(page.instance.max).toBe(100);
      expect(page.instance.step).toBe(1);
      expect(page.instance.unit).toBe('');
      expect(page.instance.decimals).toBe(0);
      expect(page.instance.showValue).toBe(true);
      expect(page.instance.disabled).toBe(false);
    });

    it('check props being set', async () => {
      const page = await render<any>(`<scale-slider></scale-slider>`);
      page.root.value = 50;
      page.root.min = 10;
      page.root.max = 90;
      page.root.step = 2;
      page.root.unit = '';
      page.root.decimals = 2;
      page.root.label = 'slider label';
      page.root.helperText = 'helper text';
      page.root.showValue = false;
      page.root.disabled = 'true';
      page.root.sliderId = 'sliderID';
      page.root.styles = 'background : red';
      await page.waitForChanges();
      expect(page.instance.value).toBe(50);
      expect(page.instance.min).toBe(10);
      expect(page.instance.max).toBe(90);
      expect(page.instance.step).toBe(2);
      expect(page.instance.unit).toBe('');
      expect(page.instance.decimals).toBe(2);
      expect(page.instance.label).toBe('slider label');
      expect(page.instance.helperText).toBe('helper text');
      expect(page.instance.showValue).toBe(false);
      expect(page.instance.disabled).toBe(true);
      expect(page.instance.sliderId).toBe('sliderID');
      expect(page.instance.styles).toBe('background : red');
    });
  });

  it('keydown [part="thumb"] with ArrowRight', async () => {
    const page = await render<any>(`<scale-slider></scale-slider>`);
    page.root.value = 50;
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowRight');
    expect(await page.instance.value).toBe(51);
  });

  it('input events', async () => {
    const page = await render<any>(`<scale-slider></scale-slider>`);
    const inputSpy = vi.fn();
    document.addEventListener('scale-input', inputSpy);
    const element = page.root.shadowRoot.querySelector('[part="thumb"]');
    element.dispatchEvent(new Event('keydown'));
    await page.waitForChanges();
    expect(inputSpy).toHaveBeenCalled();
  });

  it('keydown [part="thumb"] with ArrowUp', async () => {
    const page = await render<any>(`<scale-slider></scale-slider>`);
    page.root.value = 50;
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowUp');
    expect(await page.instance.value).toBe(60);
  });

  it('mousedown [part="thumb-wrapper"]', async () => {
    const page = await render<any>(`<scale-slider></scale-slider>`);
    // The Jest version set `dragging` on the host element here, which was a
    // separate object from the instance. Now host and instance are the same
    // object, so that line is dropped to keep the initial check as it was.
    expect(await page.instance.dragging).toBe(undefined);
    simulateMouseEvent(page, 'mousedown', '[part="thumb-wrapper"]');
    expect(await page.instance.dragging).toBe(true);
  });
});
