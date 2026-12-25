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
  Element,
  Event,
  EventEmitter,
  State,
  Host,
  Watch,
} from '@stencil/core';
import cn from 'classnames';
import { animationsFinished } from '../../utils/utils';

const ICON_SIZE = 20;

export type CloseEventTrigger = 'CLOSE_BUTTON' | 'ATTRIBUTE' | 'TIMEOUT';

export interface BeforeCloseEventDetail {
  trigger: CloseEventTrigger;
}

const iconVariantNameMap = {
  informational: 'scale-icon-alert-information',
  warning: 'scale-icon-alert-warning',
  success: 'scale-icon-action-success',
  danger: 'scale-icon-alert-error',
};

/**
 * Notification shows a short message about the state of the system, for example an error or a success.
 * Use `type` for the form: `inline` (in the content), `banner` (at the top of the page) or `toast` (floating, temporary).
 * Set `opened` to show it. Put the message in the `heading` prop or slot and in the `text` slot.
 * The component has no default slot; content without a `slot` attribute is not shown.
 *
 * @slot heading - Heading content. Use it instead of the `heading` prop for rich content.
 * @slot text - The message text below the heading, for example a `<p>` or a `scale-link`.
 * @slot icon - A custom icon. Default: an icon that matches `variant`.
 * @slot close-icon - A custom icon for the close button. Default: `scale-icon-action-circle-close`.
 * @part base - The notification box. It also gets the part names `type-<type>`, `variant-<variant>`, `open`, and `in` or `out` during the animation.
 * @part icon - The wrapper of the icon.
 * @part body - The wrapper of heading and text.
 * @part heading - The heading (`role="heading"`).
 * @part text - The wrapper of the `text` slot. Only present when the `text` slot is used.
 * @part close-button - The close button (`scale-button`). Only present when `dismissible` is `true`.
 */
@Component({
  tag: 'scale-notification',
  styleUrl: './notification.css',
  shadow: true,
})
export class Notification {
  @Element() hostElement: HTMLElement;

  /** Heading text of the notification. Keep it short. */
  @Prop() heading: string;
  /** (optional) Form of the notification: `inline` (in the page content, next to the related element), `banner` (full width at the top of the page or section, with shadow) or `toast` (floating, temporary message with a fixed width). The component does not position itself; place a toast with your own CSS. */
  @Prop() type?: 'inline' | 'banner' | 'toast' = 'inline';
  /** (optional) Meaning and color of the notification: `informational`, `success`, `warning` or `danger`. It also sets the default icon. */
  @Prop() variant?: 'danger' | 'warning' | 'success' | 'informational' =
    'informational';
  /** (optional) If `true`, the notification is visible. Set it to show or hide the notification. The component sets it to `false` when the user closes it or the `delay` ends. */
  @Prop({ reflect: true, mutable: true }) opened?: boolean;
  /** (optional) If `true`, the notification shows a close button. */
  @Prop() dismissible?: boolean = false;
  /** (optional) Time in milliseconds until the notification closes by itself. Use it for toasts. Do not use it for messages that the user must read or act on. */
  @Prop() delay?: number;
  /** @deprecated Use `inner-role` instead. The value `polite` sets `inner-role` to `status`. */
  @Prop() innerAriaLive?: string = 'assertive';
  /** (optional) ARIA role of the notification: `alert` (screen readers announce it at once; use it for important and urgent messages) or `status` (screen readers announce it when idle; use it for other messages). */
  @Prop() innerRole?: 'alert' | 'status' = 'alert';
  /** (optional) Accessible label of the close button icon. Translate it for your language. */
  @Prop() closeButtonLabel?: string = 'Close';
  /** (optional) Accessibility title of the close button icon. Translate it for your language. */
  @Prop() closeButtonTitle?: string = 'Close';
  /** Heading level (`aria-level`) of the heading, from 1 to 6. Set it so the heading fits the heading structure of the page. */
  @Prop() headingLevel: number = 2;
  /** (optional) Text that screen readers read before the heading, for example "Error". The accessible name of the heading is `<aria-heading> <heading>`. Set it to match `variant` and translate it for your language. */
  @Prop() ariaHeading?: string = 'Information';

  /** (optional) Injected styles */
  @Prop() styles?: string;

  /** What actually triggers opening/closing the notification */
  @State() isOpen: boolean = this.opened || false;
  @State() animationState: 'in' | 'out' | undefined;
  @State() hasTextSlot: boolean = false;
  // @State() hasActionSlot: boolean = false; // unused for now

  /** Fires when the notification is open and the open animation is complete. `detail` is empty. */
  @Event({ eventName: 'scale-open' }) scaleOpen: EventEmitter<void>;
  /** Fires before the notification closes. `detail.trigger` is `CLOSE_BUTTON`, `ATTRIBUTE` (you set `opened` to `false`) or `TIMEOUT` (the `delay` ended). Call `event.preventDefault()` to keep the notification open. */
  @Event({ eventName: 'scale-before-close' })
  scaleBeforeClose: EventEmitter<BeforeCloseEventDetail>;
  /** Fires when the notification is closed and the close animation is complete. `detail` is empty. */
  @Event({ eventName: 'scale-close' }) scaleClose: EventEmitter<void>;

  private lastCloseEventTrigger: CloseEventTrigger | null = null;

  connectedCallback() {
    if (this.hostElement.hasAttribute('opened')) {
      if (this.innerAriaLive === 'polite' || this.innerRole === 'status') {
        this.innerRole = 'status';
      }
      this.isOpen = true;
    }
    if (this.delay !== undefined) {
      setTimeout(this.timeout, this.delay);
    }
    this.hasTextSlot = this.hostElement.querySelector('[slot="text"]') != null;
    // this.hasActionSlot =
    //   this.hostElement.querySelector('[slot="action"]') != null;
  }

  @Watch('opened')
  openedChanged(newValue) {
    if (newValue === true) {
      this.open();
      this.lastCloseEventTrigger = 'ATTRIBUTE';
    } else if (this.isOpen) {
      this.close();
    }
  }

  open = () => {
    this.isOpen = true;
    this.animationState = 'in';
    requestAnimationFrame(async () => {
      await animationsFinished(this.hostElement.shadowRoot);
      this.animationState = undefined;
      this.scaleOpen.emit();
      if (this.delay !== undefined) {
        setTimeout(this.timeout, this.delay);
      }
    });
  };

  close = () => {
    const event = this.scaleBeforeClose.emit({
      trigger: this.lastCloseEventTrigger,
    });
    this.lastCloseEventTrigger = null;
    const prevented = event.defaultPrevented;
    if (prevented) {
      this.opened = true;
      return;
    }
    this.animationState = 'out';
    requestAnimationFrame(async () => {
      await animationsFinished(this.hostElement.shadowRoot);
      this.animationState = undefined;
      this.isOpen = false;
      this.scaleClose.emit();
    });
  };

  timeout = () => {
    this.lastCloseEventTrigger = 'TIMEOUT';
    this.opened = false;
  };

  render() {
    const IconTag = iconVariantNameMap[this.variant];
    return (
      <Host>
        {this.styles && <style>{this.styles}</style>}
        <div
          part={cn(
            'base',
            this.animationState,
            `type-${this.type}`,
            `variant-${this.variant}`,
            this.isOpen && 'open'
          )}
          role={this.innerRole}
        >
          <div part="icon" aria-hidden="true">
            <slot name="icon">
              <IconTag size={ICON_SIZE} selected={this.type === 'toast'} />
            </slot>
          </div>
          <div part="body">
            <div
              part="heading"
              role="heading"
              aria-level={this.headingLevel}
              aria-label={`${this.ariaHeading} ${this.heading}`}
            >
              {this.heading ? <span>{this.heading}</span> : null}
              <slot name="heading"></slot>
            </div>
            {this.hasTextSlot && (
              <div part="text">
                <slot name="text"></slot>
              </div>
            )}
          </div>
          {this.dismissible && (
            <scale-button
              part="close-button"
              variant="ghost"
              onClick={() => {
                this.lastCloseEventTrigger = 'CLOSE_BUTTON';
                this.opened = false;
              }}
            >
              <slot name="close-icon">
                <scale-icon-action-circle-close
                  aria-label={this.closeButtonLabel}
                  accessibilityTitle={this.closeButtonTitle}
                  decorative
                  size={ICON_SIZE}
                />
              </slot>
            </scale-button>
          )}
        </div>
      </Host>
    );
  }
}
