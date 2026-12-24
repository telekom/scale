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

import {
  Component,
  Prop,
  h,
  Method,
  Element,
  Host,
  Watch,
} from '@stencil/core';
import { HTMLStencilElement } from '@stencil/core/internal';
import classNames from 'classnames';
import statusNote from '../../utils/status-note';
@Component({
  tag: 'scale-alert',
  styleUrl: './alert.css',
  shadow: true,
})
export class Alert {
  @Element() hostElement: HTMLStencilElement;
  /** (optional) Alert size */
  @Prop() size?: string = '';
  /** (optional) Alert variant */
  @Prop() variant?: string = '';
  /** (optional) Alert title */
  @Prop({ reflect: true }) headline: string;
  /** (optional) Alert opened */
  @Prop({ reflect: true }) opened: boolean;

  @Watch('opened')
  openedChanged(newValue: boolean) {
    if (newValue) {
      this.onCloseAlertWithTimeout();
    } else {
      this.clearCloseTimeout();
    }
  }

  /** (optional) Alert timeout in milliseconds, `true` closes the alert after 2000 ms */
  @Prop() timeout?: boolean | number = false;

  @Watch('timeout')
  timeoutChanged() {
    if (this.opened) {
      this.onCloseAlertWithTimeout();
    }
  }

  /** (optional) Alert icon */
  @Prop() icon?: string = '';
  /** (optional) Injected CSS styles */
  @Prop() styles?: string;
  /** (optional) Label for close button */
  @Prop() closeButtonLabel?: string = 'Close';

  defaultTimeout = 2000;
  hasSlotClose: boolean;
  private closeTimeoutId: ReturnType<typeof setTimeout>;

  componentWillLoad() {
    this.hasSlotClose = !!this.hostElement.querySelector('[slot="close"]');
  }

  connectedCallback() {
    statusNote({ source: this.hostElement, type: 'warn' });
    // Also on reconnect (the element moved in the DOM), the timer was stopped on disconnect
    if (this.opened) {
      this.onCloseAlertWithTimeout();
    }
  }

  disconnectedCallback() {
    // On a move, the lazy build can call this after connectedCallback
    if (!this.hostElement.isConnected) {
      this.clearCloseTimeout();
    }
  }

  close = () => {
    this.opened = false;
  };

  /** Alert method: open() */
  @Method()
  async open() {
    this.opened = true;
  }

  /** Starts the timeout that closes the alert, a running one is stopped first */
  onCloseAlertWithTimeout = () => {
    this.clearCloseTimeout();
    const time = this.getTimeout();
    if (time === null) {
      return null;
    }
    this.closeTimeoutId = setTimeout(this.close, time);
  };

  clearCloseTimeout() {
    if (this.closeTimeoutId) {
      clearTimeout(this.closeTimeoutId);
      this.closeTimeoutId = undefined;
    }
  }

  /** Timeout in milliseconds, `null` means no timeout */
  getTimeout(): number | null {
    // `boolean | number` props are not parsed, attribute values stay strings
    const timeout = this.timeout as boolean | number | string;
    if (timeout === false || timeout === 'false' || timeout == null) {
      return null;
    }
    const time = Number(timeout);
    if (
      typeof timeout !== 'boolean' &&
      timeout !== '' &&
      Number.isFinite(time)
    ) {
      return time;
    }
    return this.defaultTimeout;
  }

  render() {
    if (!this.opened) {
      return null;
    }

    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}

        <div class={this.getCssClassMap()}>
          <div class="alert__body">
            <div class="alert__icon">{this.icon}</div>
            <div class="alert__content">
              <div class="alert__headline">{this.headline}</div>
              <slot />
            </div>
          </div>

          <button
            type="button"
            class="alert__close"
            aria-label={this.closeButtonLabel}
            onClick={this.close}
          >
            {this.hasSlotClose ? (
              <div class="alert__close-icon">
                <slot name="close" />
              </div>
            ) : (
              'x'
            )}
          </button>
        </div>
      </Host>
    );
  }

  getCssClassMap() {
    return classNames(
      'alert',
      this.size && `alert--size-${this.size}`,
      this.variant && `alert--variant-${this.variant}`
    );
  }
}
