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
  Method,
  h,
  State,
  Element,
  Host,
  Watch,
} from '@stencil/core';
import classNames from 'classnames';
import { formatDistance, subSeconds } from 'date-fns';
import statusNote from '../../utils/status-note';

const DEFAULT_AUTO_HIDE = 3000;

/**
 * Toast is a floating message box in the top right corner of the viewport, with a header and a body.
 * The component is a work in progress (it logs a WIP note in the console).
 * For production use, prefer `scale-notification` with `type="toast"`.
 *
 * @slot header - The header text of the toast.
 * @slot - The body content of the toast.
 * @part base - The toast box. It also gets the part names `--size-<size>`, `--variant-<variant>`, `--opened`, and `--show` or `--hide`, according to the state.
 * @part header - The header with the `header` slot, the time and the close control.
 * @part progress - The progress line that shows the remaining time. Only present when `auto-hide` is set.
 * @part body - The wrapper of the default slot.
 */
@Component({
  tag: 'scale-toast',
  styleUrl: './toast.css',
  shadow: true,
})
export class Toast {
  /** (optional) Size modifier. The value is added as the CSS class `toast--size-<value>`. The CSS defines no sizes at the moment. */
  @Prop() size?: string = '';
  /** (optional) Variant modifier. The value is added as the CSS class `toast--variant-<value>`. The CSS defines no variants at the moment. */
  @Prop() variant?: string = '';
  /** (optional) If `true`, the toast is visible. The component sets it to `false` when the toast closes. */
  @Prop({ reflect: true }) opened?: boolean;

  @Watch('opened')
  openedChanged(newValue: boolean) {
    if (newValue) {
      this.resetToast();
    }
  }

  /** (optional) Closes the toast by itself. Set a number for the time in milliseconds, or `true` for 3000 ms. A progress line shows the remaining time. Set `false` to keep the toast open. */
  @Prop() autoHide?: boolean | number = false;

  @Watch('autoHide')
  autoHideChanged() {
    // A running interval must stop when auto hide is turned off
    if (this.timerId && this.getAutoHide() === 0) {
      clearInterval(this.timerId);
      this.timerId = null;
      this.progress = 0;
    }
  }

  /** (optional) Not used by the component at the moment. */
  @Prop() animated?: boolean = true;
  /** (optional) Timestamp in milliseconds (for example `Date.now()`). The header shows it as relative time, for example "less than a minute ago" (English only). */
  @Prop() time?: number;
  /** (optional) Distance in pixels from the top edge of the viewport. */
  @Prop() positionTop?: number = 12;
  /** (optional) Distance in pixels from the right edge of the viewport. */
  @Prop() positionRight?: number = 12;
  /** (optional) Duration of the fade animation, in milliseconds. */
  @Prop() fadeDuration?: number = 500;
  /** (optional) Injected CSS styles */
  @Prop({ reflect: true }) styles?: string;
  /** (optional) Label for close button */
  @Prop() closeButtonLabel?: string = 'Close';

  /** (optional) Toast state progress */
  @State() progress: number = 0;
  /** (optional) Toast state height with offset */
  @State() toastHeightWithOffset: number = 0;
  /** (optional) Toast state hide, set while the toast fades out */
  @State() hideToast: boolean = false;

  @Element() element: HTMLElement;

  timerId = null;
  fadeTimeoutId = null;

  connectedCallback() {
    statusNote({ source: this.element, type: 'warn' });
  }

  disconnectedCallback() {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
      this.opened = false;
      this.progress = 0;
    }
  }

  close = () => {
    clearInterval(this.timerId);
    this.hideToast = true;
    clearTimeout(this.fadeTimeoutId);
    this.fadeTimeoutId = setTimeout(() => {
      this.fadeTimeoutId = null;
      this.timerId = null;
      this.opened = false;
      this.progress = 0;
    }, this.fadeDuration);
  };

  getTime = () => {
    const formattedTime =
      this.time &&
      formatDistance(subSeconds(this.time, 3), new Date(), { addSuffix: true });
    return formattedTime;
  };

  setToastTimeout = () => {
    if (this.opened && this.getAutoHide() > 0 && !this.timerId) {
      this.timerId = setInterval(() => {
        this.progress += 1 / (this.getAutoHide() / 1000);
        if (this.progress >= 100) {
          this.close();
        }
      }, 10);
    }
  };

  /** Stops a running fade-out and auto hide, so that the toast shows again */
  resetToast() {
    clearInterval(this.timerId);
    this.timerId = null;
    clearTimeout(this.fadeTimeoutId);
    this.fadeTimeoutId = null;
    this.progress = 0;
    this.hideToast = false;
  }

  /** Opens the toast (sets `opened` to `true`). */
  @Method()
  async open() {
    // While the toast fades out, `opened` is still true, so the watcher does not run
    if (this.hideToast) {
      this.resetToast();
    }
    this.opened = true;
    this.hideToast = false;
  }

  render() {
    this.setToastTimeout();
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <style>{this.transitions(this.toastHeightWithOffset)}</style>
        <style>{this.animationStyle(this.toastHeightWithOffset)}</style>

        <div class={this.getCssClassMap()} part={this.getBasePartMap()}>
          <div part="header" class="toast__header">
            <slot name="header" />

            <small>{this.getTime()}</small>
            <button
              type="button"
              class="toast__close"
              aria-label={this.closeButtonLabel}
              onClick={this.close}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          {this.getAutoHide() > 0 && (
            <div
              part="progress"
              class="toast__progress"
              style={{ width: `${this.progress}%` }}
            >
              &nbsp;
            </div>
          )}
          <div part="body" class="toast__body">
            <slot />
          </div>
        </div>
      </Host>
    );
  }

  transitions = (offset) => `
    @keyframes fadeIn {
      from {
        opacity: 0;
        top: -${offset}px;
      }
      to {
        opacity: 1;
        top: ${this.positionTop}px;
      }
    }

    @keyframes fadeOut {
      from {
        opacity: 1;
        top: ${this.positionTop}px;
        visibility: visible;
      }
      to {
        opacity: 0;
        top: -${offset}px;
        visibility: visible;
      }
    }
  `;

  animationStyle = (offset) => {
    return `
      .toast--show {
        right: ${this.positionRight}px;
        animation: fadeIn ${this.fadeDuration / 1000}s ease-in-out;
        top: ${this.positionTop}px;
        opacity: 1;
      }
      .toast--hide {
        right: ${this.positionRight}px;
        animation: fadeOut ${this.fadeDuration / 1000}s ease-in-out;
        top: -${offset}px;
        opacity: 0;
        visibility: hidden;
      }
    `;
  };

  getToastHeightWithOffset() {
    const toastHeight =
      this.element.shadowRoot.querySelector('.toast').scrollHeight;
    this.toastHeightWithOffset = toastHeight + this.positionTop;
  }

  /** Auto hide time in milliseconds, 0 means no auto hide */
  getAutoHide() {
    // `boolean | number` props are not parsed, attribute values stay strings
    const autoHide = this.autoHide as boolean | number | string;
    if (autoHide === true || autoHide === '' || autoHide === 'true') {
      return DEFAULT_AUTO_HIDE;
    }
    const time = Number(autoHide);
    return Number.isFinite(time) && time > 0 ? time : 0;
  }

  getBasePartMap() {
    return this.getCssOrBasePartMap('basePart');
  }

  getCssClassMap() {
    return this.getCssOrBasePartMap('css');
  }

  getCssOrBasePartMap(mode: 'basePart' | 'css') {
    const component = 'toast';
    const prefix = mode === 'basePart' ? '' : `${component}`;

    return classNames(
      mode === 'basePart' ? 'base' : component,
      this.size && `${prefix}--size-${this.size}`,
      this.variant && `${prefix}--variant-${this.variant}`,
      !!this.opened && `${prefix}--opened`,
      !!this.opened && !this.hideToast && `${prefix}--show`,
      !!this.hideToast && `${prefix}--hide`
    );
  }
}
