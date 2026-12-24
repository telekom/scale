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
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowRight');
    await page.waitForChanges();
    expect(inputSpy).toHaveBeenCalled();
  });

  it('does not emit events for keys that do not change the value', async () => {
    const page = await render<any>(`<scale-slider value="50"></scale-slider>`);
    const changeSpy = vi.fn();
    const inputSpy = vi.fn();
    page.root.addEventListener('scale-change', changeSpy);
    page.root.addEventListener('scale-input', inputSpy);
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'Tab');
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'Shift');
    await page.waitForChanges();
    expect(page.instance.value).toBe(50);
    expect(changeSpy).not.toHaveBeenCalled();
    expect(inputSpy).not.toHaveBeenCalled();
  });

  it('ignores the keyboard when disabled', async () => {
    const page = await render<any>(
      `<scale-slider value="50" disabled></scale-slider>`
    );
    const changeSpy = vi.fn();
    page.root.addEventListener('scale-change', changeSpy);
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowRight');
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowUp');
    await page.waitForChanges();
    expect(page.instance.value).toBe(50);
    expect(changeSpy).not.toHaveBeenCalled();
  });

  it('sets numeric aria-valuenow on both range thumbs', async () => {
    const page = await render<any>(
      `<scale-slider range value-from="20" value-to="70" inner-aria-value-text="from $from until $to"></scale-slider>`
    );
    const from = page.root.shadowRoot.querySelector('[id$="-from"]');
    const to = page.root.shadowRoot.querySelector('[id$="-to"]');
    expect(from.getAttribute('aria-valuenow')).toBe('20');
    expect(to.getAttribute('aria-valuenow')).toBe('70');
    expect(from.getAttribute('aria-valuetext')).toBe('from 20 until 70');
    expect(to.getAttribute('aria-valuetext')).toBe('from 20 until 70');

    page.root.valueTo = 80;
    await page.waitForChanges();
    expect(to.getAttribute('aria-valuenow')).toBe('80');
  });

  it('keydown [part="thumb"] with ArrowUp', async () => {
    const page = await render<any>(`<scale-slider></scale-slider>`);
    page.root.value = 50;
    simulateKeyboardEvent(page, 'keydown', '[part="thumb"]', 'ArrowUp');
    expect(await page.instance.value).toBe(60);
  });

  it('renders step marks when the range is not an exact multiple of step', async () => {
    const page = await render<any>(
      `<scale-slider min="0" max="0.7" step="0.1" show-step-marks></scale-slider>`
    );
    expect(
      page.root.shadowRoot.querySelectorAll('[part="step-mark"]').length
    ).toBe(8);

    page.root.max = 10;
    page.root.step = 3;
    await page.waitForChanges();
    expect(
      page.root.shadowRoot.querySelectorAll('[part="step-mark"]').length
    ).toBe(4);
  });

  it('snaps dragged values to the nearest step counted from min', async () => {
    const page = await render<any>(
      `<scale-slider min="5" max="105" step="10"></scale-slider>`
    );
    const slider = page.instance;
    slider.sliderTrack = {
      offsetWidth: 100,
      getBoundingClientRect: () => ({ left: 0 }),
    };
    slider.onDragStart();
    slider.onDragging({ type: 'mousemove', clientX: 42 });
    expect(slider.value).toBe(45);
    slider.onDragging({ type: 'mousemove', clientX: 48 });
    expect(slider.value).toBe(55);
    slider.onDragging({ type: 'mousemove', clientX: 100 });
    expect(slider.value).toBe(105);
  });

  it('does not add floating point noise to dragged values', async () => {
    const page = await render<any>(
      `<scale-slider min="0" max="1" step="0.1"></scale-slider>`
    );
    const slider = page.instance;
    slider.sliderTrack = {
      offsetWidth: 100,
      getBoundingClientRect: () => ({ left: 0 }),
    };
    slider.onDragStart();
    slider.onDragging({ type: 'mousemove', clientX: 30 });
    expect(slider.value).toBe(0.3);
  });

  it('places step marks by value when the range is not a multiple of step', async () => {
    const page = await render<any>(
      `<scale-slider min="0" max="10" step="3" show-step-marks></scale-slider>`
    );
    const gaps = Array.from(
      page.root.shadowRoot.querySelectorAll('[part="step-mark-gap"]')
    ).map((gap: HTMLElement) => parseFloat(gap.style.flexGrow));
    expect(gaps.slice(0, 3)).toEqual([1, 1, 1]);
    expect(gaps[3]).toBeCloseTo(1 / 3);

    page.root.max = 9;
    await page.waitForChanges();
    expect(
      page.root.shadowRoot.querySelectorAll('[part="step-mark-gap"]').length
    ).toBe(0);
  });

  it('can drag to max when the range is not a multiple of step', async () => {
    const page = await render<any>(
      `<scale-slider min="0" max="10" step="3"></scale-slider>`
    );
    const slider = page.instance;
    slider.sliderTrack = {
      offsetWidth: 100,
      getBoundingClientRect: () => ({ left: 0 }),
    };
    slider.onDragStart();
    slider.onDragging({ type: 'mousemove', clientX: 94 });
    expect(slider.value).toBe(9);
    slider.onDragging({ type: 'mousemove', clientX: 96 });
    expect(slider.value).toBe(10);
  });

  it('keeps the precision of very small steps', async () => {
    const page = await render<any>(
      `<scale-slider min="0" max="1e-9" step="1e-11"></scale-slider>`
    );
    const slider = page.instance;
    slider.setValue(slider.value + slider.step);
    expect(slider.value).toBe(1e-11);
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
