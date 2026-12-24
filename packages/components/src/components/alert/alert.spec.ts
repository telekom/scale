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
import type { Alert } from './alert';
import './alert';

describe('Alert', () => {
  let element;
  let setTimeoutSpy;

  beforeEach(async () => {
    element = document.createElement('scale-alert') as unknown as Alert;
    vi.useFakeTimers();
    setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout');
  });

  it('should match snapshot', async () => {
    // render() waits for animation frames, which fake timers would block.
    vi.useRealTimers();
    const page = await render<any>(`<scale-alert>Notifications</scale-alert>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot when opened', async () => {
    // render() waits for animation frames, which fake timers would block.
    vi.useRealTimers();
    const page = await render<any>(
      `<scale-alert opened=true >Notifications</scale-alert>`
    );
    expect(page.root.shadowRoot).toBeTruthy();
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot with hasSlotClose', async () => {
    // render() waits for animation frames, which fake timers would block.
    vi.useRealTimers();
    const page = await render<any>(`
      <scale-alert opened=true>
        Notifications
        <div slot="close">
          Close
        </div>
      </scale-alert>
      `);
    expect(page.root.shadowRoot).toBeTruthy();
    expect(page.root).toMatchSnapshot();
  });

  it('should close the alert', () => {
    expect(element.opened).toBe(undefined);
    element.close();
    expect(element.opened).toBe(false);
  });

  it('should open the alert', () => {
    expect(element.opened).toBe(undefined);
    element.open();
    expect(element.opened).toBe(true);
  });

  it('should not open the alert/ should not render, if the alert is already opened', () => {
    element.opened = true;
    expect(element.root).toBeFalsy();
  });

  it('should closed the alert after default timeout', () => {
    element.timeout = true;
    element.onCloseAlertWithTimeout();

    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
    expect(setTimeoutSpy).toHaveBeenLastCalledWith(
      expect.any(Function),
      element.defaultTimeout
    );
  });

  it('should closed the alert after set timeout', () => {
    element.timeout = 500;
    element.onCloseAlertWithTimeout();

    expect(setTimeoutSpy).toHaveBeenCalledTimes(1);
    expect(setTimeoutSpy).toHaveBeenLastCalledWith(expect.any(Function), 500);
  });

  it('should start the timeout when the alert opens, not on each render', async () => {
    // The timeout must run in real time, together with the render cycle.
    vi.useRealTimers();
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const { root, waitForChanges } = await render<any>(
      `<scale-alert>Notifications</scale-alert>`
    );
    root.timeout = 200;
    await waitForChanges();
    await wait(150);
    await root.open();
    await waitForChanges();
    await wait(100);
    expect(root.opened).toBe(true);
    await wait(250);
    expect(root.opened).toBe(false);
  });

  it('should handle css classes', () => {
    element.size = 'small';
    expect(element.getCssClassMap()).toContain('alert--size-small');

    element.variant = 'primary';
    expect(element.getCssClassMap()).toContain('alert--variant-primary');
  });
});
