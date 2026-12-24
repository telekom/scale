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

@Component({
  tag: 'scale-toast',
  styleUrl: './toast.css',
  shadow: true,
})
export class Toast {
  /** (optional) Toast size */
  @Prop() size?: string = '';
  /** (optional) Toast variant */
  @Prop() variant?: string = '';
  /** (optional) Toast opened */
  @Prop({ reflect: true }) opened?: boolean;

  @Watch('opened')
  openedChanged(newValue: boolean) {
    if (newValue) {
      this.resetToast();
    }
  }

  /** (optional) Toast autohide time in milliseconds, `true` hides the toast after 3000 ms */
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

  /** (optional) Animated toast */
  @Prop() animated?: boolean = true;
  /** (optional) Toast time */
  @Prop() time?: number;
  /** (optional) Toast position at the top */
  @Prop() positionTop?: number = 12;
  /** (optional) Toast position right */
  @Prop() positionRight?: number = 12;
  /** (optional) Toast fade duration */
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

  /** Toast method: open() */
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
